import type {
  CommentsResponse,
  CreateCommentDto,
  CreateCommentResponse,
  CreatePostDto,
  CreatePostResponse,
  CreateReactionDto,
  GetCommentsParams,
  GetPostsParams,
  PostsResponse,
  ReactionResponse,
  SearchPostsParams,
  SinglePostResponse,
  UpdateCommentDto,
  UpdatePostDto,
  UserReactionsResponse,
} from '@/app/lib/api/types'
import { apiClient } from '../client'

export const communityService = {
  // ========== Posts ==========

  // Create new post (authenticated)
  createPost: async (data: CreatePostDto): Promise<CreatePostResponse> => {
    const response = await apiClient.post<CreatePostResponse>(
      '/community/posts',
      data,
    )
    return response.data
  },

  // Get posts list (public, with optional filters)
  getPosts: async (params?: GetPostsParams): Promise<PostsResponse> => {
    const cleanParams = params
      ? Object.fromEntries(
          Object.entries(params).filter(([_, v]) => v !== undefined),
        )
      : {}

    const response = await apiClient.get<PostsResponse>('/community/posts', {
      params: cleanParams,
    })
    return response.data
  },

  // Get single post by slug (public)
  getPostBySlug: async (slug: string): Promise<SinglePostResponse> => {
    const response = await apiClient.get<SinglePostResponse>(
      `/community/posts/${slug}`,
    )
    return response.data
  },

  // Update post (authenticated, author only)
  updatePost: async (
    id: string,
    data: UpdatePostDto,
  ): Promise<SinglePostResponse> => {
    const response = await apiClient.patch<SinglePostResponse>(
      `/community/posts/${id}`,
      data,
    )
    return response.data
  },

  // Delete post (authenticated, author or admin only)
  deletePost: async (id: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(
      `/community/posts/${id}`,
    )
    return response.data
  },

  // ========== Comments ==========

  // Create comment (authenticated)
  createComment: async (
    postId: string,
    data: CreateCommentDto,
  ): Promise<CreateCommentResponse> => {
    const response = await apiClient.post<CreateCommentResponse>(
      `/community/posts/${postId}/comments`,
      data,
    )
    return response.data
  },

  // Get comments for a post (public)
  getComments: async (
    postId: string,
    params?: GetCommentsParams,
  ): Promise<CommentsResponse> => {
    const cleanParams = params
      ? Object.fromEntries(
          Object.entries(params).filter(([_, v]) => v !== undefined),
        )
      : {}

    const response = await apiClient.get<CommentsResponse>(
      `/community/posts/${postId}/comments`,
      {
        params: cleanParams,
      },
    )
    return response.data
  },

  // Update comment (authenticated, author only)
  updateComment: async (
    id: string,
    data: UpdateCommentDto,
  ): Promise<CreateCommentResponse> => {
    const response = await apiClient.patch<CreateCommentResponse>(
      `/community/comments/${id}`,
      data,
    )
    return response.data
  },

  // Delete comment (authenticated, author or admin only)
  deleteComment: async (id: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(
      `/community/comments/${id}`,
    )
    return response.data
  },

  // ========== Reactions ==========

  // Toggle reaction (upvote/un-upvote) (authenticated)
  toggleReaction: async (
    data: CreateReactionDto,
  ): Promise<ReactionResponse> => {
    const response = await apiClient.post<ReactionResponse>(
      '/community/reactions',
      data,
    )
    return response.data
  },

  // Get current user's reactions (authenticated)
  getMyReactions: async (): Promise<UserReactionsResponse> => {
    const response = await apiClient.get<UserReactionsResponse>(
      '/community/reactions/me',
    )
    return response.data
  },

  // ========== Search ==========

  // Search posts (public)
  searchPosts: async (params: SearchPostsParams): Promise<PostsResponse> => {
    const response = await apiClient.get<PostsResponse>('/community/search', {
      params,
    })
    return response.data
  },
}
