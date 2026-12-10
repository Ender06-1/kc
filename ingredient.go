package main

import (
	"errors"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type Ingredient struct {
	gorm.Model
	Name string
	Unit string
}

type UpsertIngredientCmd struct {
	Name string
	Unit string
}

type IngredientDto struct {
	Id   uint   `json:"id"`
	Name string `json:"name"`
	Unit string `json:"unit"`
}

func makeIngredientDto(ingredient Ingredient) IngredientDto {
	return IngredientDto{
		Id:   ingredient.ID,
		Name: ingredient.Name,
		Unit: ingredient.Unit,
	}
}

func registerIngredientRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/ingredient", func(ctx *gin.Context) {
		ingredients, err := gorm.G[Ingredient](db).Find(ctx)
		if err != nil {
			ctx.Status(http.StatusInternalServerError)
			return
		}

		dtos := Map(ingredients, makeIngredientDto)

		ctx.JSON(http.StatusOK, dtos)
	})

	router.GET("/ingredient/:id", func(ctx *gin.Context) {
		id, err := strconv.ParseUint(ctx.Param("id"), 10, 64)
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

		dto := makeIngredientDto(ingredient)

		ctx.JSON(http.StatusOK, dto)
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
