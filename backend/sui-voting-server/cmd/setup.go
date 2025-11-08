package cmd

import (
	api_route "sui-voting/api_route"

	"github.com/gin-gonic/gin"
)

func setupApiRoutes(server *gin.Engine, port string) {
	api_route.InitializeCommentHandler(server, port)
}
