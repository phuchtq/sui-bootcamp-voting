package request

type CreateCommentRequest struct {
	ProposalId    string `json:"proposal_id" validate:"required"`
	CommentorAddr string `json:"comment_addr" validate:"required"`
	Content       string `json:"content" validate:"required"`
}
