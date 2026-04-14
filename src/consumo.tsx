import React from 'react';
import {Button, StyleSheet, Text, TextInput, View, Alert} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const Consumo = () => {
  const [number1, setNumber1] = React.useState('');
  const [number2, setNumber2] = React.useState('');
  const [resultado, setResultado] = React.useState('');

  const showAlert = (message: string) => {
    Alert.alert('Erro', message);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.texto}>Distância Percorrida (km)</Text>
        <TextInput
          style={styles.input}
          onChangeText={setNumber1}
          value={number1}
          placeholder="0"
          keyboardType="numeric"
        />
        <Text style={styles.texto}>Combustível gasto (L)</Text>
        <TextInput
          style={styles.input}
          onChangeText={setNumber2}
          value={number2}
          placeholder="0"
          keyboardType="numeric"
        />
        <View style={styles.buttonContainer}>
          <Button
            title="Calcular"
            onPress={() => {
              const dist = parseFloat(number1) || 0;
              const litros = parseFloat(number2) || 0;
              if (dist > 0 && litros > 0) {
                const consumo = dist / litros;
                setResultado(`Consumo Médio: ${consumo.toFixed(2)} km/L`);
              } else {
                Alert.alert('Atenção!','A distância e o consumo em litros devem ser maiores que zero!');
              }
            }}
          />
        </View>
        {resultado ? <Text style={styles.resultado}>{resultado}</Text> : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: {
    marginBottom: 4,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  input: {
    height: 40,
    marginHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    padding: 10,
    textAlign: 'center',
    width: 200,
  },
  buttonContainer: {
    width: 120,
    alignSelf: 'center',
    marginTop: 12,
  },
  resultado: {
    marginTop: 20,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Consumo;