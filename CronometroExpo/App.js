import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  // O useEffect inicia o intervalo quando o cronômetro está ativo.
  // Quando pausamos, ele limpa o intervalo.
  useEffect(() => {
    let intervalo;

    if (ativo) {
      intervalo = setInterval(() => {
        setSegundos((valorAtual) => valorAtual + 1);
      }, 1000);
    }

    return () => {
      if (intervalo) {
        clearInterval(intervalo);
      }
    };
  }, [ativo]);

  function iniciarOuPausar() {
    setAtivo(!ativo);
  }

  function zerar() {
    setAtivo(false);
    setSegundos(0);
  }

  function formatarTempo() {
    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = segundos % 60;

    return (
      String(minutos).padStart(2, '0') +
      ':' +
      String(segundosRestantes).padStart(2, '0')
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Cronômetro</Text>

      <Text style={styles.tempo}>{formatarTempo()}</Text>

      <Text style={styles.status}>
        {ativo ? 'Cronômetro em andamento' : 'Cronômetro pausado'}
      </Text>

      <View style={styles.botao}>
        <Button
          title={ativo ? 'Pausar' : 'Iniciar'}
          onPress={iniciarOuPausar}
        />
      </View>

      <View style={styles.botao}>
        <Button title="Zerar" onPress={zerar} color="#666666" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 35,
  },
  tempo: {
    fontSize: 64,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  status: {
    fontSize: 16,
    marginBottom: 35,
    color: '#555555',
  },
  botao: {
    width: 180,
    marginVertical: 7,
  },
});
