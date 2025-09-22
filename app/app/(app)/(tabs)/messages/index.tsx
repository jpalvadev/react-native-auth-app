import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import FAB from '@/components/fab/fab';
import MessageItem from '@/components/messages/MessageItem';
import { fetchMessages } from '@/utils/api';
import { useTheme } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    View,
} from 'react-native';
// import { COLORS } from '../../../../utils/colors';

const MessagesTab = () => {
    const { colors } = useTheme();
    const {
        data: messages,
        isLoading,
        isPending,
        isError,
        refetch,
    } = useQuery({
        queryKey: ['messages'],
        queryFn: () => fetchMessages(),
    });

    if (isError) {
        return (
            <ErrorState message="Failed to fetch Messages" onRetry={refetch} />
        );
    }

    return (
        <View style={styles.container}>
            {isPending ? (
                <ActivityIndicator size="large" color={colors.primary} />
            ) : (
                <FlatList
                    ListEmptyComponent={
                        !isPending && (
                            <EmptyState message="No hay mensajes todavía" />
                        )
                    }
                    data={messages?.data}
                    renderItem={({ item }) => <MessageItem message={item} />}
                    contentContainerStyle={styles.list}
                    keyExtractor={(item) => item.id.toString()}
                    refreshControl={
                        <RefreshControl
                            refreshing={isPending}
                            onRefresh={refetch}
                        />
                    }
                />
            )}
            <FAB />
        </View>
    );
};

export default MessagesTab;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        padding: 16,
    },
});
