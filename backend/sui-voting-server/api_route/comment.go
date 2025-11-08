package apiroute

import (
	"sui-voting/handler"

	"github.com/gin-gonic/gin"
)

func InitializeCommentHandler(server *gin.Engine, port string) {
	var contextPath string = "api/comments"

	var norGroup = server.Group(contextPath)

	norGroup.GET("/proposal/:id", handler.GetProposalComments)
	norGroup.POST("", handler.CreateComment)
}
