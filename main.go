package main

import (
	"log"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

func Map[T, U any](s []T, mapper func(T) U) []U {
	res := make([]U, 0, len(s))
	for _, e := range s {
		res = append(res, mapper(e))
	}
	return res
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
