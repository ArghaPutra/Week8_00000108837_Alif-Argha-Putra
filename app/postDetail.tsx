import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { api } from '../services/api';

type UserDetail = { name: string; email: string };
type PostDetail = { title: string; body: string };
type Comment = { id: number; name: string; email: string; body: string };

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams();
  const [post, setPost] = useState<PostDetail | null>(null);
  const [user, setUser] = useState<UserDetail | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id && userId) {
      fetchData();
    }
  }, [id, userId]);

  const fetchData = async () => {
    try {
      const [postRes, userRes, commentsRes] = await Promise.all([
        api.getPostDetail(Number(id)),
        api.getUserDetail(Number(userId)),
        api.getPostComments(Number(id)),
      ]);
      setPost(postRes.data);
      setUser(userRes.data);
      setComments(commentsRes.data);
    } catch (error) {
      console.error('Error fetching detail data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    setSubmitting(true);
    try {
      const response = await api.postComment(Number(id), {
        name: user?.name || 'Guest User',
        email: user?.email || 'guest@example.com',
        body: newComment,
      });
      if (response.status === 201) {
        setComments([response.data, ...comments]);
        setNewComment('');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      Alert.alert('Error', 'Gagal menambahkan komentar.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#E10600" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.postCard}>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.authorLabel}>POST CREATED BY</Text>
        <View style={styles.userSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
          </View>
          <View>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
        </View>
      </View>

      <View style={styles.commentsHeaderContainer}>
        <Text style={styles.commentsHeader}>Comments</Text>
        <View style={styles.badgeSolid}>
            <Text style={styles.badgeSolidText}>{comments.length}</Text>
        </View>
      </View>

      <View style={styles.addCommentContainer}>
        <TextInput
          style={styles.commentInput}
          placeholder="What are your thoughts?"
          placeholderTextColor="#C7C7CC"
          value={newComment}
          onChangeText={setNewComment}
          multiline
          editable={!submitting}
        />
        <TouchableOpacity 
          style={[styles.submitCommentBtn, submitting && styles.submitButtonDisabled]}
          onPress={handleAddComment}
          disabled={submitting}
          activeOpacity={0.8}
        >
          {submitting ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.submitCommentText}>Post Comment</Text>
          )}
        </TouchableOpacity>
      </View>
      
      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentCard}>
          <View style={styles.commentHeader}>
            <View style={styles.commentAvatar}>
               <Text style={styles.commentAvatarText}>{comment.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.commentName} numberOfLines={1}>{comment.name}</Text>
              <Text style={styles.commentEmail}>{comment.email}</Text>
            </View>
          </View>
          <Text style={styles.commentBody}>{comment.body}</Text>
        </View>
      ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  content: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F2F7' },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#1C1C1E', marginBottom: 12, textTransform: 'capitalize' },
  body: { fontSize: 16, color: '#3A3A3C', lineHeight: 24 },
  divider: { height: 1, backgroundColor: '#E5E5EA', marginVertical: 20 },
  authorLabel: { fontSize: 12, fontWeight: '700', color: '#8E8E93', marginBottom: 12, letterSpacing: 1 },
  userSection: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#E10600',
    justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  userName: { fontSize: 16, fontWeight: '600', color: '#1C1C1E' },
  userEmail: { fontSize: 14, color: '#8E8E93', marginTop: 2 },
  commentsHeaderContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, marginLeft: 8 },
  commentsHeader: { fontSize: 20, fontWeight: '800', color: '#1C1C1E', marginRight: 8 },
  badgeSolid: { backgroundColor: '#1C1C1E', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  badgeSolidText: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  commentCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12,
  },
  commentHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  commentAvatar: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: '#F2F2F7',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  commentAvatarText: { color: '#8E8E93', fontSize: 16, fontWeight: '700' },
  commentName: { fontSize: 15, fontWeight: '600', color: '#1C1C1E', textTransform: 'capitalize' },
  commentEmail: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  commentBody: { fontSize: 14, color: '#3A3A3C', lineHeight: 22 },
  addCommentContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  commentInput: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: '#1C1C1E',
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  submitCommentBtn: {
    backgroundColor: '#E10600',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitCommentText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  submitButtonDisabled: { backgroundColor: '#FF8B88' },
});
