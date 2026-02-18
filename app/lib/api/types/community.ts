// Community Types

export type CommunityPostType = 'question' | 'win' | 'tip' | 'discussion'
export type PostSortType = 'new' | 'trending' | 'unanswered'
export type ReactionTargetType = 'post' | 'comment'
export type CommunityPostStatus = 'published' | 'archived'

// Author
export interface CommunityAuthor {
  id: string
  name: string
  email?: string
  avatar: string | null
}

// Post Image
export interface CommunityPostImage {
  id: string
  imageUrl: string
  caption?: string
  order: number
}

export interface CreatePostImageDto {
  imageUrl: string
  caption?: string
}

// Trek and Operator info
export interface PostTrekInfo {
  id: string
  title: string
  slug: string
  location: string
}

export interface PostOperatorInfo {
  id: string
  operatorName: string
  slug: string
}

// Post
export interface CommunityPost {
  id: string
  title: string
  slug: string
  content: string
  type: CommunityPostType
  status: CommunityPostStatus
  viewCount: number
  upvoteCount: number
  commentCount: number
  createdAt: string
  updatedAt: string
  author: CommunityAuthor
  images?: CommunityPostImage[]
  hasUserReacted?: boolean
  trek?: PostTrekInfo
  operator?: PostOperatorInfo
}

export interface CreatePostDto {
  title: string // 10-200 characters
  content: string // Min 20 characters
  type: CommunityPostType
  trekId?: string // Optional trek association
  operatorId?: string // Optional operator association
  offeringId?: string // Optional offering association
  images?: CreatePostImageDto[] // Max 10 images
}

export interface UpdatePostDto {
  title?: string
  content?: string
}

// Comment
export interface CommunityComment {
  id: string
  postId: string
  content: string
  upvoteCount: number
  createdAt: string
  updatedAt: string
  author: CommunityAuthor
  hasUserReacted?: boolean
}

export interface CreateCommentDto {
  content: string // Min 1 character
}

export interface UpdateCommentDto {
  content: string
}

// Reaction
export interface CreateReactionDto {
  targetType: ReactionTargetType
  targetId: string
}

export interface ReactionResponse {
  message: string
  action: 'added' | 'removed'
  upvoteCount: number
}

export interface UserReaction {
  id: string
  targetType: ReactionTargetType
  targetId: string
  createdAt: string
}

// Pagination
export interface PaginationParams {
  page?: number
  limit?: number
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

// API Responses
export interface PostsResponse {
  message: string
  posts: CommunityPost[]
  pagination: PaginationMeta
}

export interface SinglePostResponse {
  message: string
  post: CommunityPost
}

export interface CreatePostResponse {
  message: string
  post: CommunityPost
}

export interface CommentsResponse {
  message: string
  comments: CommunityComment[]
  pagination: PaginationMeta
}

export interface CreateCommentResponse {
  message: string
  comment: CommunityComment
}

export interface UserReactionsResponse {
  message: string
  reactions: UserReaction[]
}

// Query Params
export interface GetPostsParams extends PaginationParams {
  sort?: PostSortType
  type?: CommunityPostType
  trekId?: string // Filter by trek
  operatorId?: string // Filter by operator
  offeringId?: string // Filter by offering
}

export interface SearchPostsParams extends PaginationParams {
  query: string
}

export interface GetCommentsParams extends PaginationParams {}
