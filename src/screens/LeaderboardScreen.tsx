import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'


type Props = NativeStackScreenProps<RootStackParamList, 'Leaderboard'>
const LEADERBOARD_KEY = 'RN_QUIZ_LEADERBOARD_V1'


export default function LeaderboardScreen({ navigation }: Props) {
    const [board, setBoard] = useState<{ name: string; score: number; date: string }[]>([])


    useEffect(() => {
        const load = async () => {
            const raw = await AsyncStorage.getItem(LEADERBOARD_KEY)
            const list = raw ? JSON.parse(raw) : []
            setBoard(list)
        };
        const unsub = navigation.addListener('focus', load)
        load();
        return unsub
    }, [navigation])


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Leaderboard</Text>
            <FlatList
                data={board}
                keyExtractor={(item, i) => item.date + i}
                renderItem={({ item, index }) => (
                    <View style={styles.row}>
                        <Text style={styles.rank}>{index + 1}</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.meta}>{new Date(item.date).toLocaleString()} — {item.score} / 20</Text>
                        </View>
                    </View>
                )}
            />


            <TouchableOpacity onPress={() => navigation.navigate('Quiz')} style={styles.btn}>
                <Text>Play Again</Text>
            </TouchableOpacity>
        </View>
    )
}


const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 24, marginBottom: 12 },
    row: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
    rank: { width: 30, fontSize: 18 },
    name: { fontSize: 16 },
    meta: { color: '#666' },
    btn: { marginTop: 20, alignSelf: 'center' }
});