package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type Recipe struct {
	ID     int    `json:"id"`
	Name   string `json:"name"`
	Amount uint   `json:"amount"`
}

func registerRecipeRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/recipe", func(ctx *gin.Context) {
		recipes, err := gorm.G[Recipe](db).Find(ctx)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.JSON(http.StatusOK, recipes)
	})

	router.POST("/recipe", func(ctx *gin.Context) {
		var cmd struct {
			Name        string
			Amount      uint
			Ingredients []struct {
				IngredientID int
				Amount       uint
			}
		}
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.String(http.StatusBadRequest, "%v", err)
			return
		}

		recipe := Recipe{Name: cmd.Name, Amount: cmd.Amount}
		if err := gorm.G[Recipe](db).Create(ctx, &recipe); err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		var recipeIngredients []RecipeIngredient
		for _, ing := range cmd.Ingredients {
			recipeIngredients = append(
				recipeIngredients,
				RecipeIngredient{IngredientID: ing.IngredientID, RecipeID: recipe.ID, Amount: ing.Amount},
			)
		}

		if err := gorm.G[RecipeIngredient](db).CreateInBatches(ctx, &recipeIngredients, len(recipeIngredients)); err != nil {
			gorm.G[Recipe](db).Where("id = ?", recipe.ID).Delete(ctx)
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.Status(http.StatusCreated)
	})
}
