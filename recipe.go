package main

import (
	"errors"
	"log"
	"net/http"
	"slices"
	"strconv"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type Recipe struct {
	gorm.Model
	Name        string
	Servings    uint
	Ingredients []RecipeIngredient `gorm:"constraint:OnDelete:CASCADE"`
}

type RecipeIngredient struct {
	IngredientID uint       `gorm:"primaryKey"`
	RecipeID     uint       `gorm:"primaryKey"`
	Ingredient   Ingredient `gorm:"constraint:OnDelete:CASCADE"`
	Amount       float64
}

type UpsertRecipeCmd struct {
	Name        string `json:"name"`
	Amount      uint   `json:"amount"`
	Ingredients []struct {
		IngredientID uint    `json:"ingredientId"`
		Amount       float64 `json:"amount"`
	} `json:"ingredients"`
}

type RecipeIngredientDto struct {
	Ingredient IngredientDto `json:"ingredient"`
	Amount     float64       `json:"amount"`
}

type RecipeDto struct {
	Id          uint                  `json:"id"`
	Name        string                `json:"name"`
	Amount      uint                  `json:"amount"`
	Ingredients []RecipeIngredientDto `json:"ingredients"`
}

func makeRecipeDto(recipe Recipe) (RecipeDto, error) {
	riDtos := slices.Collect(func(yield func(RecipeIngredientDto) bool) {
		for _, ri := range recipe.Ingredients {
			ingredient := makeIngredientDto(ri.Ingredient)

			i := RecipeIngredientDto{Ingredient: ingredient, Amount: ri.Amount}
			if !yield(i) {
				return
			}
		}
	})

	dto := RecipeDto{
		Id:          recipe.ID,
		Name:        recipe.Name,
		Amount:      recipe.Servings,
		Ingredients: riDtos,
	}

	return dto, nil
}

func registerRecipeRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/recipe", func(ctx *gin.Context) {
		recipes, err := gorm.G[Recipe](db).Preload("Ingredients.Ingredient", nil).Find(ctx)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		dtos := make([]RecipeDto, 0, len(recipes))
		for _, r := range recipes {
			dto, err := makeRecipeDto(r)
			if err != nil {
				ctx.Status(http.StatusInternalServerError)
				log.Print(err)
				return
			}

			dtos = append(dtos, dto)
		}

		ctx.JSON(http.StatusOK, dtos)
	})

	router.GET("/recipe/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseInt(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusNotFound)
			log.Print(err)
			return
		}

		recipe, err := gorm.G[Recipe](db).Preload("Ingredients.Ingredient", nil).Where("id = ?", id).First(ctx)
		if err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				ctx.Status(http.StatusNotFound)
			} else {
				ctx.Status(http.StatusInternalServerError)
			}
			log.Print(err)
			return
		}

		dto, err := makeRecipeDto(recipe)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		ctx.JSON(http.StatusOK, dto)
	})

	router.POST("/recipe", func(ctx *gin.Context) {
		var cmd UpsertRecipeCmd
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.String(http.StatusBadRequest, "%v", err)
			log.Print(err)
			return
		}

		recipe := Recipe{Name: cmd.Name, Servings: cmd.Amount}
		if err := gorm.G[Recipe](db).Create(ctx, &recipe); err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		var recipeIngredients []RecipeIngredient
		for _, ing := range cmd.Ingredients {
			recipeIngredients = append(
				recipeIngredients,
				RecipeIngredient{IngredientID: ing.IngredientID, RecipeID: recipe.ID, Amount: ing.Amount},
			)
		}

		if err := db.Model(&recipe).Association("Ingredients").Append(recipeIngredients); err != nil {
			if _, err := gorm.G[Recipe](db).Where("id = ?", recipe.ID).Delete(ctx); err != nil {
				log.Print(err)
			}
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		ctx.Status(http.StatusCreated)
	})

	router.PUT("/recipe/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseUint(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusNotFound)
			log.Print(err)
			return
		}

		var cmd UpsertRecipeCmd
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.String(http.StatusBadRequest, "%v", err)
			log.Print(err)
			return
		}

		recipe := Recipe{Name: cmd.Name, Servings: cmd.Amount}
		if _, err := gorm.G[Recipe](db).Where("id = ?", id).Updates(ctx, recipe); err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		recipe.ID = uint(id)

		var recipeIngredients []RecipeIngredient
		for _, ing := range cmd.Ingredients {
			recipeIngredients = append(
				recipeIngredients,
				RecipeIngredient{IngredientID: ing.IngredientID, RecipeID: recipe.ID, Amount: ing.Amount},
			)
		}

		if err := db.Model(&recipe).Association("Ingredients").Replace(recipeIngredients); err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		ctx.Status(http.StatusOK)
	})

	router.DELETE("/recipe/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseInt(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusNotFound)
			log.Print(err)
			return
		}

		if _, err := gorm.G[Recipe](db).Where("id = ?", id).Delete(ctx); err != nil {
			ctx.Status(http.StatusInternalServerError)
			log.Print(err)
			return
		}

		ctx.Status(http.StatusOK)
	})
}
