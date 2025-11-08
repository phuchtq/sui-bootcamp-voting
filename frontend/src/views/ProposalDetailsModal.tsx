import { FC, useState, useEffect } from "react";
import { Proposal, Comment } from "../types";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { SERVER } from "../constants";

// interface Comment {
//     id: string;
//     proposalId: string;
//     author: string;
//     content: string;
//     timestamp: number;
// }

interface ProposalDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    proposal: Proposal;
}
export const ProposalDetailsModal: FC<ProposalDetailsModalProps> = ({
    isOpen,
    onClose,
    proposal
}) => {
    const currentAccount = useCurrentAccount();
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState("");
    const [isLoadingComments, setIsLoadingComments] = useState(false);
    const [isSubmittingComment, setIsSubmittingComment] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch comments when modal opens
    useEffect(() => {
        if (isOpen && proposal.id) {
            fetchComments();
        }
    }, [isOpen, proposal.id]);

    const fetchComments = async () => {
        setIsLoadingComments(true);
        setError(null);
        try {
            // Replace with your actual API endpoint
            const response = await fetch(`${SERVER}/api/comments/proposal/${proposal.id.id}`);
            if (!response.ok) throw new Error('Failed to fetch comments');
            const data = await response.json();
            setComments(data);
        } catch (err) {
            console.error('Error fetching comments:', err);
            setError('Failed to load comments');
        } finally {
            setIsLoadingComments(false);
        }
    };

    const handleSubmitComment = async () => {
        if (!newComment.trim() || !currentAccount?.address) return;

        setIsSubmittingComment(true);
        setError(null);
        try {
            // Replace with your actual API endpoint
            const response = await fetch(`${SERVER}/api/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    comment_addr: currentAccount.address,
                    content: newComment.trim(),
                    proposal_id: proposal.id.id
                }),
            });

            if (!response.ok) throw new Error('Failed to submit comment');

            const newCommentData = await response.json();
            setComments([...comments, newCommentData]);
            setNewComment("");
        } catch (err) {
            console.error('Error submitting comment:', err);
            setError('Failed to submit comment');
        } finally {
            setIsSubmittingComment(false);
        }
    };

    const formatTimestamp = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const formatExpiration = (expiration: number) => {
        const isMilliseconds = expiration > 1000000000000;
        const expirationDate = isMilliseconds ? new Date(expiration) : new Date(expiration * 1000);
        return expirationDate.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Proposal Details
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full transition-colors group"
                        title="Close"
                    >
                        <svg className="w-6 h-6 text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto flex-1 p-6">
                    {/* Proposal Information Table */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
                            Proposal Information
                        </h3>
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                            <table className="w-full">
                                <tbody>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 w-1/3">
                                            ID
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 break-all">
                                            {proposal.id.id}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Title
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                                            {proposal.title}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Description
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                                            {proposal.description}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Creator
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400 break-all font-mono text-sm">
                                            {proposal.creator}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Status
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${proposal.status.variant === "Active"
                                                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                                                }`}>
                                                {proposal.status.variant}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Expiration
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                                            {formatExpiration(proposal.expiration)}
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            Yes Votes
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-semibold">
                                                <span className="mr-1.5">👍</span>
                                                {proposal.voted_yes_count}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800">
                                            No Votes
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold">
                                                <span className="mr-1.5">👎</span>
                                                {proposal.voted_no_count}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
                            Comments ({comments.length})
                        </h3>

                        {/* Comment Input */}
                        {currentAccount && (
                            <div className="mb-6">
                                <textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Write a comment..."
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    rows={3}
                                    disabled={isSubmittingComment}
                                />
                                <div className="flex justify-end mt-2">
                                    <button
                                        onClick={handleSubmitComment}
                                        disabled={!newComment.trim() || isSubmittingComment}
                                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {isSubmittingComment ? "Posting..." : "Post Comment"}
                                    </button>
                                </div>
                            </div>
                        )}

                        {!currentAccount && (
                            <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg text-yellow-800 dark:text-yellow-200">
                                Please connect your wallet to comment
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400">
                                {error}
                            </div>
                        )}

                        {/* Comments List */}
                        {isLoadingComments ? (
                            <div className="flex justify-center items-center py-8">
                                <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                            </div>
                        ) : comments.length === 0 ? (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                No comments yet. Be the first to comment!
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {comments.map((comment) => (
                                    <div
                                        key={comment.comment_id}
                                        className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                                    {comment.comment_addr.substring(0, 2).toUpperCase()}
                                                </div>
                                                <span className="font-mono text-sm text-gray-700 dark:text-gray-300">
                                                    {comment.comment_addr.substring(0, 6)}...{comment.comment_addr.substring(comment.comment_addr.length - 4)}
                                                </span>
                                            </div>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                {formatTimestamp(comment.created_at)}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                            {comment.content}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={onClose}
                        className="w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};