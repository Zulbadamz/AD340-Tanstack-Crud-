import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import {
    createPost,
    deletePost,
    fetchPosts,
    patchPostTitle,
    updatePost,
} from "./api";

import FilterInput from "./components/FilterInput";
import PostForm from "./components/PostForm";
import PostItem from "./components/PostItem";

export default function Main() {
  const [filterUserId, setFilterUserId] = useState("");
  const [editPost, setEditPost] = useState(null);
  const queryClient = useQueryClient();

  const { data: posts, isLoading } = useQuery(["posts", filterUserId], () =>
    fetchPosts(filterUserId)
  );

  const createMutation = useMutation(createPost, {
    onSuccess: () => queryClient.invalidateQueries(["posts"]),
  });

  const updateMutation = useMutation(updatePost, {
    onSuccess: () => queryClient.invalidateQueries(["posts"]),
  });

  const patchMutation = useMutation(patchPostTitle, {
    onSuccess: () => queryClient.invalidateQueries(["posts"]),
  });

  const deleteMutation = useMutation(deletePost, {
    onSuccess: () => queryClient.invalidateQueries(["posts"]),
  });

  const handleSubmit = (post) => {
    if (editPost) {
      updateMutation.mutate(post);
      setEditPost(null);
    } else {
      createMutation.mutate({ ...post, userId: 1 });
    }
  };

  const handlePatch = (post) => {
    patchMutation.mutate({ id: post.id, title: post.title + " (patched)" });
  };

  const handleDelete = (id) => {
    deleteMutation.mutate(id);
  };

  const handleEdit = (post) => setEditPost(post);

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 10 }}>
      <FilterInput value={filterUserId} onChange={setFilterUserId} />
      <PostForm initialData={editPost || { title: "", body: "" }} onSubmit={handleSubmit} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostItem
            post={item}
            onEdit={handleEdit}
            onPatch={handlePatch}
            onDelete={handleDelete}
          />
        )}
      />
    </View>
  );
}
