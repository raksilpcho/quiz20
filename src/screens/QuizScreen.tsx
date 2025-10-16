import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import questionsBank, { Question } from '../data/questions'
import { shuffle } from '../utils/shuffle'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../App'

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>

const LEADERBOARD_KEY = 'RN_QUIZ_LEADERBOARD_V1'


export default function QuizScreen({ navigation }: Props) {
    const [questions, setQuestions] = useState<Question[]>([])
    const [index, setIndex] = useState(0)
    const [score, setScore] = useState(0)
    const [selected, setSelected] = useState<number | null>(null)


    useEffect(() => {
        const pick = () => {
            const pool = shuffle(questionsBank).slice(0, 20)
            const prepared = pool.map((q) => {
                const optionObjs = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correctIndex }))
                const shuffled = shuffle(optionObjs)
                const options = shuffled.map((s) => s.opt)
                const correctIndex = shuffled.findIndex((s) => s.isCorrect)
                return { ...q, options, correctIndex } as Question
            });
            setQuestions(prepared)
            setIndex(0)
            setScore(0)
            setSelected(null)
        };
        pick()
    }, [])

    const current = questions[index]


    const onSelect = (i: number) => {
        if (selected !== null) return
        setSelected(i);
        if (current && i === current.correctIndex) {
            setScore((s) => s + 1)
        }


        setTimeout(() => {
            if (index + 1 >= questions.length) {
                finishQuiz();
            } else {
                setIndex((n) => n + 1)
                setSelected(null)
            }
        }, 600);
    };

    const finishQuiz = async () => {
        Alert.alert('Quiz finished', `Your score: ${score}/${questions.length}`)
        try {
            const raw = await AsyncStorage.getItem(LEADERBOARD_KEY)
            const board: { name: string; score: number; date: string }[] = raw ? JSON.parse(raw) : []
            board.push({ name: 'You', score, date: new Date().toISOString() })
            board.sort((a, b) => b.score - a.score)
            await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(board.slice(0, 50)))
        } catch (e) {
            console.warn(e);
        }
        navigation.navigate('Leaderboard')
    };


    if (!current) {
        return (
            <View style={styles.container}>
                <Text>Loading questions...</Text>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.progress}>Question {index + 1}/{questions.length}</Text>
                <Text style={styles.score}>Score: {score}</Text>
            </View>


            <Text style={styles.question}>{current.question}</Text>


            {current.options.map((opt, i) => {
                const isSelected = selected === i
                const isCorrect = selected !== null && i === current.correctIndex
                return (
                    <TouchableOpacity
                        key={i}
                        style={[styles.option, isSelected && (isCorrect ? styles.correct : styles.wrong)]}
                        onPress={() => onSelect(i)}
                        activeOpacity={0.8}
                        accessibilityLabel={`option-${i}`}
                    >
                        <Text style={styles.optionText}>{opt}</Text>
                    </TouchableOpacity>
                )
            })}


            <TouchableOpacity style={styles.leaderBtn} onPress={() => navigation.navigate('Leaderboard')}>
                <Text>View Leaderboard</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    progress: { fontSize: 16 },
    score: { fontSize: 16 },
    question: { fontSize: 20, marginVertical: 8 },
    option: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', marginVertical: 6 },
    optionText: { fontSize: 16 },
    correct: { backgroundColor: '#d4ffd4' },
    wrong: { backgroundColor: '#ffd4d4' },
    leaderBtn: { marginTop: 20, alignSelf: 'center' }
});