import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { longestCommonPrefix} from '../utils/helpFunctions'
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'LongestCommonPrefix'>;


export default function LongestCommonPrefix({ navigation }: Props) {
    const inputExample1  = ["flower","flow","flight"]
    const inputExample2 = ["dog","racecar","car"]

    return (
        <View style={styles.container}>
            <Text style={styles.input}>Input:  {inputExample1 + " "}</Text>
             <Text style={styles.input}>Output:  {longestCommonPrefix(inputExample1)}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    input: { fontSize: 20, marginVertical: 8 },
});
