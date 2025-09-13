import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import React from 'react';
import snakeImg from '../../../assets/img/snake.jpg';
import pass from '../../../assets/img/pass.jpg';
import sinal from '../../../assets/img/sinal.jpg';
import lottie from '../../../assets/img/lottie.jpg';
import { styles } from './Styles';
import { Ionicons } from '@expo/vector-icons';

export default function PortfolioScreen() {
  const batSinal = () => {
    Linking.openURL(
      'https://github.com/Felix-Oliveira/projeto-bat-sinal-dio',
    );
  };

  const batPass = () => {
    Linking.openURL(
      'https://github.com/Felix-Oliveira/projeto-bat-pass-generetor-dio',
    );
  };



  return (
    <View style={styles.container}>
      {/* Título e Ícone do React */}
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Conheça Meus Projetos em </Text>
        <View style={styles.subTitle}>
          <Ionicons
            name="logo-react"
            size={24}
            color={'#61DAFB'}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.titleText}>{'React Native'}</Text>
        </View>
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>

        {/* Card 2 */}
        <TouchableOpacity onPress={batSinal} style={styles.card}>
          <Image source={sinal} style={styles.cardImage} />
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>Projeto Bat Sinal</Text>
          </View>
        </TouchableOpacity>

        {/* Card 3 */}
        <TouchableOpacity onPress={batPass} style={styles.card}>
          <Image source={pass} style={styles.cardImage} />
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>Projeto Bat Pass</Text>
          </View>
        </TouchableOpacity>


      </View>
    </View>
  );
}
