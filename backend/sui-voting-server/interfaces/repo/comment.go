package repo

import (
	"context"
	"sui-voting/model/entity"
)

type ICommentRepo interface {
	GetProposalComments(id string, ctx context.Context) (*[]entity.Comment, error)
	CreateComment(comment entity.Comment, ctx context.Context) (*entity.Comment, error)
	UpdateComment(comment entity.Comment, ctx context.Context) error
}
