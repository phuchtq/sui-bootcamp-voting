package businesslogic

import (
	"context"
	"database/sql"
	"log"
	"sui-voting/interfaces/repo"
	"sui-voting/model/dto/request"
	"sui-voting/model/entity"
	"sui-voting/repository"
	"sui-voting/repository/db"
	db_server "sui-voting/repository/db_server"
	"sui-voting/utils"
	"time"

	"sui-voting/interfaces/service"
)

type commentService struct {
	commentRepo repo.ICommentRepo
	logger      *log.Logger
}

func InitializeCommentService(db *sql.DB, logger *log.Logger) service.ICommentService {
	return &commentService{
		commentRepo: repository.InitializeCommentRepo(db, logger),
		logger:      logger,
	}
}

func GenerateCommentService() (service.ICommentService, error) {
	var logger = utils.GetLogConfig()

	cnn, err := db.ConnectDB(logger, db_server.InitializePostgreSQL())

	if err != nil {
		return nil, err
	}

	return InitializeCommentService(cnn, logger), nil
}

// CreateComment implements service.ICommentService.
func (c *commentService) CreateComment(req request.CreateCommentRequest, ctx context.Context) (*entity.Comment, error) {
	var curTime time.Time = time.Now()

	commentRes, err := c.commentRepo.CreateComment(entity.Comment{
		CommentId:     utils.GenerateId(),
		ProposalId:    req.ProposalId,
		CommentorAddr: req.CommentorAddr,
		Content:       req.Content,
		CreatedAt:     curTime,
		UpdatedAt:     curTime,
	}, ctx)

	return commentRes, err
}

// GetProposalComments implements service.ICommentService.
func (c *commentService) GetProposalComments(id string, ctx context.Context) (*[]entity.Comment, error) {
	return c.commentRepo.GetProposalComments(id, ctx)
}

// UpdateComment implements service.ICommentService.
func (c *commentService) UpdateComment(comment entity.Comment, ctx context.Context) error {
	panic("unimplemented")
}
