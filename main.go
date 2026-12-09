package main

import (
	"log"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

type RecipeIngredient struct {
	IngredientID int        `gorm:"primaryKey" json:"ingredientId"`
	Ingredient   Ingredient `gorm:"constraint:OnDelete:CASCADE" json:"ingredient"`
	RecipeID     int        `gorm:"primaryKey" json:"recipeId"`
	Recipe       Recipe     `gorm:"constraint:OnDelete:CASCADE" json:"recipe"`
	Amount       uint       `json:"amount"`
}

func main() {
	db, err := gorm.Open(sqlite.Open("kc.db?_pragma=foreign_keys(1)"), &gorm.Config{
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

	registerIngredientRoutes(router, db)
	registerRecipeRoutes(router, db)

	router.Run()
}
