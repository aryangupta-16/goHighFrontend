import { communityService } from '@/app/lib/api/services'
import type {
  CreateCommentDto,
  CreatePostDto,
  CreateReactionDto,
  GetCommentsParams,
  GetPostsParams,
  SearchPostsParams,
  UpdateCommentDto,
  UpdatePostDto,
} from '@/app/lib/api/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Query keys
export const communityKeys = {
  all: ['community'] as const,
  posts: () => [...communityKeys.all, 'posts'] as const,
  postsList: (params?: GetPostsParams) =>
    [...communityKeys.posts(), 'list', params] as const,
  postBySlug: (slug: string) =>
    [...communityKeys.posts(), 'detail', slug] as const,
  search: (params: SearchPostsParams) =>
    [...communityKeys.posts(), 'search', params] as const,
  comments: (postId: string) =>
    [...communityKeys.all, 'comments', postId] as const,
  commentsList: (postId: string, params?: GetCommentsParams) =>
    [...communityKeys.comments(postId), 'list', params] as const,
  reactions: () => [...communityKeys.all, 'reactions'] as const,
  myReactions: () => [...communityKeys.reactions(), 'my'] as const,
}

/**
 * Hook to fetch posts list with filters
 */
export function usePosts(params?: GetPostsParams) {
  return useQuery({
    queryKey: communityKeys.postsList(params),
    queryFn: () => communityService.getPosts(params),
  })
}

/**
 * Hook to fetch a single post by slug
 */
export function usePostBySlug(slug: string) {
  return useQuery({
    queryKey: communityKeys.postBySlug(slug),
    queryFn: () => communityService.getPostBySlug(slug),
    enabled: !!slug,
  })
}

/**
 * Hook to search posts
 */
export function useSearchPosts(params: SearchPostsParams) {
  return useQuery({
    queryKey: communityKeys.search(params),
    queryFn: () => communityService.searchPosts(params),
    enabled: !!params.query && params.query.length > 0,
  })
}

/**
 * Hook to fetch comments for a post
 */
export function useComments(postId: string, params?: GetCommentsParams) {
  return useQuery({
    queryKey: communityKeys.commentsList(postId, params),
    queryFn: () => communityService.getComments(postId, params),
    enabled: !!postId,
  })
}

/**
 * Hook to fetch current user's reactions
 */
export function useMyReactions() {
  return useQuery({
    queryKey: communityKeys.myReactions(),
    queryFn: communityService.getMyReactions,
  })
}

/**
 * Hook to create a new post
 */
export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePostDto) => communityService.createPost(data),
    onSuccess: () => {
      // Invalidate all post lists
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
    },
  })
}

/**
 * Hook to update a post
 */
export function useUpdatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePostDto }) =>
      communityService.updatePost(id, data),
    onSuccess: result => {
      // Invalidate the specific post and all post lists
      queryClient.invalidateQueries({
        queryKey: communityKeys.postBySlug(result.post.slug),
      })
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
    },
  })
}

/**
 * Hook to delete a post
 */
export function useDeletePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => communityService.deletePost(id),
    onSuccess: () => {
      // Invalidate all post lists
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
    },
  })
}

/**
 * Hook to create a comment
 */
export function useCreateComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      postId,
      data,
    }: {
      postId: string
      data: CreateCommentDto
    }) => communityService.createComment(postId, data),
    onSuccess: (_, variables) => {
      // Invalidate comments for this post
      queryClient.invalidateQueries({
        queryKey: communityKeys.comments(variables.postId),
      })
      // Also invalidate the post to update comment count
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
    },
  })
}

/**
 * Hook to update a comment
 */
export function useUpdateComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCommentDto }) =>
      communityService.updateComment(id, data),
    onSuccess: result => {
      // Invalidate comments for the post
      queryClient.invalidateQueries({
        queryKey: communityKeys.comments(result.comment.postId),
      })
    },
  })
}

/**
 * Hook to delete a comment
 */
export function useDeleteComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: { id: string; postId: string }) =>
      communityService.deleteComment(id),
    onSuccess: (_, variables) => {
      // Invalidate comments for this post
      queryClient.invalidateQueries({
        queryKey: communityKeys.comments(variables.postId),
      })
      // Also invalidate posts to update comment count
      queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
    },
  })
}

/**
 * Hook to toggle reaction (upvote/un-upvote)
 */
export function useToggleReaction() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateReactionDto) =>
      communityService.toggleReaction(data),
    onSuccess: (_, variables) => {
      // Invalidate based on target type
      if (variables.targetType === 'post') {
        queryClient.invalidateQueries({ queryKey: communityKeys.posts() })
      } else if (variables.targetType === 'comment') {
        queryClient.invalidateQueries({ queryKey: communityKeys.all })
      }
      // Invalidate user's reactions
      queryClient.invalidateQueries({ queryKey: communityKeys.myReactions() })
    },
  })
}
