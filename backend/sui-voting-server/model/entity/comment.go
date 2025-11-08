package entity

import "time"

type Comment struct {
	CommentId     string    `json:"comment_id"`
	ProposalId    string    `json:"proposal_id"`
	CommentorAddr string    `json:"comment_addr"`
	Content       string    `json:"content"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

func GetCommentTable() string {
	return "comments"
}
