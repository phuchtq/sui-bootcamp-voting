package service

import (
	"context"
	"sui-voting/model/dto/request"
	"sui-voting/model/entity"
)

type ICommentService interface {
	GetProposalComments(id string, ctx context.Context) (*[]entity.Comment, error)
	CreateComment(req request.CreateCommentRequest, ctx context.Context) (*entity.Comment, error)
	UpdateComment(comment entity.Comment, ctx context.Context) error
}
