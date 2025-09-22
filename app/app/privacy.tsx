import React from 'react';
import { StyleSheet } from 'react-native';
import Webview from 'react-native-webview';

const Page = () => {
    return (
        <Webview
            style={styles.container}
            source={{ uri: 'https://galaxies.dev/privacy' }}
        />
    );
};

export default Page;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
