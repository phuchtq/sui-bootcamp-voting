package repository

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"log"
	"sui-voting/constant/noti"
	"sui-voting/interfaces/repo"
	"sui-voting/model/entity"
)

type commentRepo struct {
	db     *sql.DB
	logger *log.Logger
}

func InitializeCommentRepo(db *sql.DB, logger *log.Logger) repo.ICommentRepo {
	return &commentRepo{
		db:     db,
		logger: logger,
	}
}

// CreateComment implements repo.ICommentRepo.
func (c *commentRepo) CreateComment(comment entity.Comment, ctx context.Context) (*entity.Comment, error) {
	var errLogMsg string = fmt.Sprintf(noti.REPO_ERR_MSG, entity.GetCommentTable()) + "CreateComment - "
	var query string = "INSERT INTO " + entity.GetCommentTable() + "(id, proposal_id, comment_addr, content, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6)"

	if _, err := c.db.Exec(query, comment.CommentId, comment.ProposalId, comment.CommentorAddr, comment.Content, comment.CreatedAt, comment.UpdatedAt); err != nil {
		c.logger.Println(errLogMsg + err.Error())
		return nil, errors.New(noti.INTERNALL_ERR_MSG)
	}

	return &comment, nil
}

// GetProposalComments implements repo.ICommentRepo.
func (c *commentRepo) GetProposalComments(id string, ctx context.Context) (*[]entity.Comment, error) {
	var errLogMsg string = fmt.Sprintf(noti.REPO_ERR_MSG, entity.GetCommentTable()) + "GetProposalComments - "
	var query string = "SELECT * FROM " + entity.GetCommentTable() + " WHERE proposal_id = $1"
	var INTERNALL_ERR_MSG error = errors.New(noti.INTERNALL_ERR_MSG)

	rows, err := c.db.Query(query, id)
	if err != nil {
		c.logger.Println(errLogMsg + err.Error())
		return nil, INTERNALL_ERR_MSG
	}

	var res []entity.Comment
	for rows.Next() {
		var x entity.Comment
		if err := rows.Scan(&x.CommentId, &x.ProposalId, &x.CommentorAddr, &x.Content, &x.CreatedAt, &x.UpdatedAt); err != nil {
			c.logger.Println(errLogMsg, err.Error())
			return nil, INTERNALL_ERR_MSG
		}

		res = append(res, x)
	}

	return &res, nil
}

// UpdateComment implements repo.ICommentRepo.
func (c *commentRepo) UpdateComment(comment entity.Comment, ctx context.Context) error {
	panic("unimplemented")
}
