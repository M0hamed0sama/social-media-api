import { defineRelations } from "drizzle-orm";
import * as schema from "./schema/index.js";

export const relations = defineRelations(schema, (r) => ({
  users: {
    posts: r.many.posts(),
    comments: r.many.comments(),
    likes: r.many.likes(),

    //users that this user follows
    followings: r.many.follows({
      from: r.users.id,
      to: r.follows.followerId,
    }),
    // users  that follow this user
    followers: r.many.follows({
      from: r.users.id,
      to: r.follows.followedId,
    }),
  },
  posts: {
    author: r.one.users({
      from: r.posts.authorId,
      to: r.users.id,
    }),
    comments: r.many.comments(),
    likes: r.many.likes(),
    tags: r.many.tags(),
  },
  comments: {
    user: r.one.users({
      from: r.comments.userId,
      to: r.users.id,
    }),
    post: r.one.posts({
      from: r.comments.postId,
      to: r.posts.id,
    }),
  },
  likes: {
    user: r.one.users({
      from: r.likes.userId,
      to: r.users.id,
    }),
    post: r.one.posts({
      from: r.likes.userId,
      to: r.posts.id,
    }),
  },
  tags: {
    posts: r.many.posts({
      from: r.tags.id.through(r.postTag.tagId),
      to: r.posts.id.through(r.postTag.postId),
    }),
  },

  follows: {
    //users that this user follows
    followings: r.one.follows({
      from: r.follows.followerId,
      to: r.users.id,
      optional: false,
    }),
    // users  that follow this user
    followers: r.one.follows({
      from: r.follows.followedId,
      to: r.users.id,
      optional: false,
    }),
  },
}));
