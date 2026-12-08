package main

import (
	"log"
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

type Ingredient struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
	Unit string `json:"unit"`
}

type Recipe struct {
	ID     int    `json:"id"`
	Name   string `json:"name"`
	Amount uint   `json:"amount"`
}

type RecipeIngredient struct {
	IngredientID int        `gorm:"primaryKey" json:"ingredientId"`
	Ingredient   Ingredient `gorm:"constraint:OnDelete:CASCADE" json:"ingredient"`
	RecipeID     int        `gorm:"primaryKey" json:"recipeId"`
	Recipe       Recipe     `gorm:"constraint:OnDelete:CASCADE" json:"recipe"`
	Amount       uint       `json:"amount"`
}

func main() {
	db, err := gorm.Open(sqlite.Open("kc.db"), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})
	if err != nil {
		log.Fatal(err)
	}

	if err := db.AutoMigrate(
		&Ingredient{},
		&Recipe{},
		&RecipeIngredient{},
	); err != nil {
		log.Fatal(err)
	}

	router := gin.Default()
	router.Use(cors.Default())

	router.GET("/ingredient", func(ctx *gin.Context) {
		ingredients, err := gorm.G[Ingredient](db).Find(ctx)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.JSON(http.StatusOK, ingredients)
	})

	router.POST("/ingredient", func(ctx *gin.Context) {
		c := ctx.Request.Context()

		var cmd struct {
			Name string
			Unit string
		}
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.Status(http.StatusBadRequest)
			return
		}

		ingredient := Ingredient{Name: cmd.Name, Unit: cmd.Unit}

		if err := gorm.G[Ingredient](db).Create(c, &ingredient); err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.Status(http.StatusCreated)
	})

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

	router.Run()
}
