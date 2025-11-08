package handler

import (
	action_type "sui-voting/constant/action_type"
	"sui-voting/model/dto/request"
	"sui-voting/model/dto/response"
	business_logic "sui-voting/usecase/business_logic"
	"sui-voting/utils"

	"github.com/gin-gonic/gin"
)

func GetProposalComments(ctx *gin.Context) {
	service, err := business_logic.GenerateCommentService()
	if err != nil {
		utils.ProcessResponse(utils.GenerateInvalidRequestAndSystemProblemModel(ctx, err))
		return
	}

	res, err := service.GetProposalComments(ctx.Param("id"), ctx)

	utils.ProcessResponse(response.APIResponse{
		Data1:    res,
		Data2:    res,
		ErrMsg:   err,
		Context:  ctx,
		PostType: action_type.NON_POST,
	})
}

func CreateComment(ctx *gin.Context) {
	var request request.CreateCommentRequest
	if ctx.ShouldBindJSON(&request) != nil {
		utils.ProcessResponse(utils.GenerateInvalidRequestAndSystemProblemModel(ctx, nil))
		return
	}

	service, err := business_logic.GenerateCommentService()
	if err != nil {
		utils.ProcessResponse(utils.GenerateInvalidRequestAndSystemProblemModel(ctx, err))
		return
	}

	res, err := service.CreateComment(request, ctx)

	utils.ProcessResponse(response.APIResponse{
		Data1:    res,
		Data2:    res,
		ErrMsg:   err,
		Context:  ctx,
		PostType: action_type.CREATE_ACTION,
	})

}
