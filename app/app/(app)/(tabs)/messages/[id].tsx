import { ErrorState } from '@/components/common/ErrorState';
import { useAuth } from '@/context/AuthContext';
import { deleteMessage, fetchMessage, updateMessage } from '@/utils/api';
import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Toast from 'react-native-toast-message';

interface IconButtonProps {
    /**
     * Tipo de icono que acepta solo nombres válidos de Ionicons
     *
     * Explicación del tipado:
     * - `Ionicons.glyphMap` es un objeto que contiene todos los nombres de iconos disponibles
     * - `typeof Ionicons.glyphMap` obtiene el tipo de ese objeto
     * - `keyof` extrae todas las claves del objeto como un union type
     *
     * Resultado: icon solo acepta strings como "home", "settings", "add-circle", etc.
     * TypeScript proporcionará autocompletado y validará que el icono existe
     */
    icon: keyof typeof Ionicons.glyphMap;
    onPress: () => void;
    disabled?: boolean;
    color?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
    icon,
    onPress,
    disabled,
    color,
}) => {
    return (
        <TouchableOpacity>
            <Ionicons
                name={icon}
                size={24}
                disabled={disabled}
                style={styles.iconButton}
                onPress={onPress}
                color={color}
            />
        </TouchableOpacity>
    );
};

const MessageItemPage = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { userId } = useAuth();
    const queryClient = useQueryClient();
    const [editedText, setEditedText] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    const {
        data: message,
        isLoading,
        isPending,
        isError,
        refetch,
    } = useQuery({
        queryKey: ['messages', id],
        queryFn: () => fetchMessage(+id),
    });

    useEffect(() => {
        if (message?.data?.content) {
            console.log(message.data.content);
            setEditedText(message.data.content);
        }
    }, [message?.data?.content]);

    const updateMutation = useMutation({
        mutationFn: () => updateMessage(Number(id), { content: editedText }),
        onSuccess: ({ data }) => {
            queryClient.invalidateQueries({ queryKey: ['messages', id] });
            setIsEditing(false);

            if (!data) {
                // Alert.alert('Failed to send message', 'Please try again');
                Toast.show({
                    type: 'error', // or 'error' or 'delete'
                    text1: 'Failed to send message!',
                    text2: 'Please try again',
                });
            } else {
                // Success
                Toast.show({
                    type: 'success',
                    text1: 'Message updated!',
                    text2: 'Your message was updated successfully',
                });
            }
        },
        onError: (error) => {
            Toast.show({
                type: 'error', // or 'error' or 'delete'
                text1: 'Failed to update message!',
                text2: 'Please try again',
            });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: () => deleteMessage(Number(id)),
        onSuccess: ({ data }) => {
            queryClient.invalidateQueries({ queryKey: ['messages'] });
            setIsEditing(false);

            // Success
            Toast.show({
                type: 'success',
                text1: 'Message deleted!',
                text2: 'Your message was deleted successfully',
            });
            router.back();
        },
        onError: (error) => {
            Toast.show({
                type: 'error', // or 'error' or 'delete'
                text1: 'Failed to delete message!',
                text2: 'Please try again',
            });
        },
    });

    if (isPending) return <ActivityIndicator style={styles.center} />;
    if (isError)
        return (
            <ErrorState onRetry={refetch} message="Failed to load message" />
        );
    if (!message)
        return <ErrorState onRetry={refetch} message="message not found" />;

    const isOwnMessage = message.data?.userId === userId;

    const handleUpdate = () => {
        if (editedText.trim() !== message.data?.content) {
            updateMutation.mutate();
        } else {
            setIsEditing(false);
        }
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: `Message #${id}` }} />
            {isOwnMessage ? (
                <View style={[styles.ownMessageContainer]}>
                    {isEditing ? (
                        <>
                            <TextInput
                                value={editedText}
                                onChangeText={setEditedText}
                                style={styles.editInput}
                                multiline
                            />
                            <View style={styles.controls}>
                                <IconButton
                                    icon="checkmark"
                                    onPress={handleUpdate}
                                    color="#4194cf"
                                />
                                <IconButton
                                    icon="close"
                                    onPress={() => setIsEditing(false)}
                                    disabled={isPending}
                                    color="#ff4f3f"
                                />
                            </View>
                        </>
                    ) : (
                        <>
                            <Text style={[styles.messageText]}>
                                {message?.data?.content}
                            </Text>
                            <View style={styles.controls}>
                                <IconButton
                                    icon="pencil"
                                    onPress={() => setIsEditing(true)}
                                    color="#4194cf"
                                />
                                <IconButton
                                    icon="trash"
                                    onPress={() => deleteMutation.mutate()}
                                    disabled={isPending}
                                    color="#ff4f3f"
                                />
                            </View>
                        </>
                    )}
                </View>
            ) : (
                <View style={styles.otherOwnerMessageContainer}>
                    <Text>{message?.data?.content}</Text>
                </View>
            )}

            <IconButton icon="arrow-back" onPress={() => router.back()} />
        </View>
    );
};

export default MessageItemPage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    iconButton: {
        padding: 8,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ownMessageContainer: {
        padding: 16,
        borderRadius: 12,
    },
    messageText: {
        color: '#fff',
        fontSize: 16,
        lineHeight: 24,
    },
    controls: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 8,
        justifyContent: 'flex-end',
    },
    editInput: {
        fontSize: 16,
        lineHeight: 24,
        borderRadius: 8,
        padding: 8,

        backgroundColor: '#fff',
    },
    otherOwnerMessageContainer: {
        backgroundColor: '#f5f5f5',
        padding: 16,
        borderRadius: 12,
    },
});
