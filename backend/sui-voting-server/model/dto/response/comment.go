package response

import "time"

type CommentResponse struct {
	CommentId     string    `json:"comment_id"`
	ProposalId    string    `json:"proposal_id"`
	CommentorAddr string    `json:"comment_addr"`
	Content       string    `json:"content"`
	CreatedAt     time.Time `json:"created_at"`
}
