package response

import "github.com/gin-gonic/gin"

type APIResponse struct {
	Data1    interface{}
	Data2    interface{}
	ErrMsg   error
	Context  *gin.Context
	PostType string
}

type MessageAPIResponse struct {
	Message string `json:"message"`
}
