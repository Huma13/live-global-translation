import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const App = () => {
    const [text, setText] = useState('');
    const [translatedText, setTranslatedText] = useState('');

    const translateWithGoogle = async (text, targetLang = 'es') => {
    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetch(url);
        const result = await response.json();
        setTranslatedText(result[0][0][0]);
    } catch (error) {
        console.error('Translation error:', error);
    }
};

return (
    <View style={styles.container}>
    <Text style={styles.heading}>Real-time Translation</Text>
    <TextInput
        style={styles.input}
        placeholder="Enter text in English"
        value={text}
        onChangeText={setText}
    />
    <Button title="Translate to Spanish" onPress={() => translateWithGoogle(text)} />
    <Text style={styles.result}>Translation: {translatedText}</Text>
    </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    input: { borderWidth: 1, padding: 10, marginBottom: 20 },
    result: { fontSize: 18, marginTop: 20 }
});
import { Text, View } from 'react-native';

export default function App() {
return (
    <View>
    <Text>Hello, World!</Text>
    </View>
    );
}

import { Text, View } from 'react-native';

export default function App() {
    return (
    <View>
        <Text>Hello, World!</Text>
    </View>
    );
}

export default App;
