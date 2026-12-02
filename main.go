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
	ID     int
	Name   string
	Amount int
}

type RecipeIngredient struct {
	IngredientID int        `gorm:"primaryKey"`
	Ingredient   Ingredient `gorm:"constraint:OnDelete:CASCADE"`
	RecipeID     int        `gorm:"primaryKey"`
	Recipe       Recipe     `gorm:"constraint:OnDelete:CASCADE"`
	Quantity     int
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
		c := ctx.Request.Context()

		ingredients, err := gorm.G[Ingredient](db).Find(c)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.JSON(http.StatusOK, ingredients)
	})

	router.POST("/ingredient", func(ctx *gin.Context) {
		c := ctx.Request.Context()

		var cmd struct {
			Name string `json:"name"`
			Unit string `json:"unit"`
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

		ctx.JSON(http.StatusCreated, ingredient)
	})

	router.Run()
}
