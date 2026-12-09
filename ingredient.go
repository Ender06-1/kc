package main

import (
	"errors"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type Ingredient struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
	Unit string `json:"unit"`
}

type UpsertIngredientCmd struct {
	Name string
	Unit string
}

func registerIngredientRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/ingredient", func(ctx *gin.Context) {
		ingredients, err := gorm.G[Ingredient](db).Find(ctx)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.JSON(http.StatusOK, ingredients)
	})

	router.GET("/ingredient/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseInt(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusNotFound)
			return
		}

		ingredient, err := gorm.G[Ingredient](db).Where("id = ?", id).First(ctx)
		if err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				ctx.Status(http.StatusNotFound)
			} else {
				ctx.Status(http.StatusInternalServerError)
			}
			return
		}

		ctx.JSON(http.StatusOK, ingredient)
	})

	router.POST("/ingredient", func(ctx *gin.Context) {
		var cmd UpsertIngredientCmd
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.Status(http.StatusBadRequest)
			return
		}

		ingredient := Ingredient{Name: cmd.Name, Unit: cmd.Unit}

		if err := gorm.G[Ingredient](db).Create(ctx, &ingredient); err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.Status(http.StatusCreated)
	})

	router.PUT("/ingredient/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseInt(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusBadRequest)
			return
		}

		var cmd UpsertIngredientCmd
		if err := ctx.BindJSON(&cmd); err != nil {
			ctx.Status(http.StatusBadRequest)
			return
		}

		ingredient := Ingredient{Name: cmd.Name, Unit: cmd.Unit}

		_, err = gorm.G[Ingredient](db).Where("id = ?", id).Updates(ctx, ingredient)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		ctx.Status(http.StatusOK)
	})

	router.DELETE("/ingredient/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseInt(ctx.Param("id"), 10, 64)
		if err != nil {
			ctx.Status(http.StatusNotFound)
			return
		}

		_, err = gorm.G[Ingredient](db).Where("id = ?", id).Delete(ctx)
		if err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				ctx.Status(http.StatusNotFound)
			} else {
				ctx.Status(http.StatusInternalServerError)
			}
			return
		}

		ctx.Status(http.StatusOK)
	})
}
