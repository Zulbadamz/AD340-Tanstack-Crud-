import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Page() {
  const [posts, setPosts] = useState<{ id: number; title: string }[]>([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('');

  // Add new post
  const addPost = () => {
    if (!title.trim()) return;
    setPosts([{ id: Date.now(), title }, ...posts]);
    setTitle('');
  };

  // Delete post
  const deletePost = (id: number) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  // Filtered posts
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>TanStack CRUD Demo</Text>

      {/* Filter Input */}
      <TextInput
        style={styles.input}
        placeholder="Filter posts"
        value={filter}
        onChangeText={setFilter}
      />

      {/* Add Post Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="New post title"
          value={title}
          onChangeText={setTitle}
        />
        <Button title="Add Post" onPress={addPost} />
      </View>

      {/* Post List */}
      {filteredPosts.length > 0 ? (
        <FlatList
          data={filteredPosts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.post}>
              <Text style={styles.postTitle}>{item.title}</Text>
              <TouchableOpacity onPress={() => deletePost(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      ) : (
        <Text style={styles.noPosts}>No posts yet</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  form: {
    marginBottom: 20,
  },
  post: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  postTitle: {
    fontSize: 16,
  },
  delete: {
    color: 'red',
    fontWeight: 'bold',
  },
  noPosts: {
    textAlign: 'center',
    color: '#555',
    marginTop: 20,
  },
});
