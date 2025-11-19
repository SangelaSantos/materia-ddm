import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useRouter } from 'expo-router';

export default function Home() {
    const [name, setName] = useState('');
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo!</Text>
            <Input placeholder="Digite seu nome" onChangeText={setName} />
            <Button
                title="Entrar"
                onPress={() => {
                    if (name.trim() !== '') {
                        router.push('/dashboard');
                    } else {
                        alert('Por favor, digite seu nome!');
                    }
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#67159C',
        marginBottom: 3,
    },
});