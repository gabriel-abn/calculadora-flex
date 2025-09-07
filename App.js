import { useState } from 'react';
import { Alert, StatusBar, StyleSheet, View } from 'react-native';
import {
	Appbar,
	Button,
	Card,
	DefaultTheme,
	Provider as PaperProvider,
	Text,
	TextInput
} from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const theme = {
	...DefaultTheme,
	colors: {
		...DefaultTheme.colors,
		primary: '#7B2CBF',
		accent: '#7B2CBF',
	},
};

export default function App() {
	const [precoGasolina, setPrecoGasolina] = useState('');
	const [precoEtanol, setPrecoEtanol] = useState('');
	const [resultado, setResultado] = useState('');

	const calcular = () => {
		// Validações
		if (!precoGasolina || !precoEtanol) {
			Alert.alert(
				'Atenção!',
				'Obrigatório informar o valor da gasolina e do etanol!',
				[{ text: 'OK' }]
			);
			return;
		}

		const valorGasolina = parseFloat(precoGasolina.replace(',', '.'));
		const valorEtanol = parseFloat(precoEtanol.replace(',', '.'));

		if (isNaN(valorGasolina) || isNaN(valorEtanol) || valorGasolina <= 0 || valorEtanol <= 0) {
			Alert.alert(
				'Atenção!',
				'Obrigatório informar o valor da gasolina e do etanol!',
				[{ text: 'OK' }]
			);
			return;
		}

		// Cálculo do percentual
		const percentual = (valorEtanol / valorGasolina) * 100;

		// Recomendação
		if (percentual <= 70) {
			setResultado(`${Math.round(percentual)}% Recomendamos o uso do Etanol`);
		} else {
			setResultado(`${Math.round(percentual)}% Recomendamos o uso da Gasolina`);
		}
	};

	const limpar = () => {
		setPrecoGasolina('');
		setPrecoEtanol('');
		setResultado('');
	};

	return (
		<PaperProvider theme={theme}>
			<SafeAreaProvider>
				<StatusBar backgroundColor="#7B2CBF" barStyle="light-content" />
				<SafeAreaView style={styles.container}>
					<Appbar.Header style={styles.header}>
						<Appbar.Content title="Calculadora Flex" titleStyle={styles.headerTitle} />
					</Appbar.Header>

					<View style={styles.content}>
						<Card style={styles.card}>
							<Card.Content>
								<TextInput
									label="Preço da Gasolina"
									value={precoGasolina}
									onChangeText={setPrecoGasolina}
									keyboardType="numeric"
									mode="outlined"
									style={styles.input}
									outlineColor="#E0E0E0"
									activeOutlineColor="#7B2CBF"
								/>

								<TextInput
									label="Preço do Etanol"
									value={precoEtanol}
									onChangeText={setPrecoEtanol}
									keyboardType="numeric"
									mode="outlined"
									style={styles.input}
									outlineColor="#E0E0E0"
									activeOutlineColor="#7B2CBF"
								/>

								<Button
									mode="contained"
									onPress={calcular}
									style={styles.button}
									contentStyle={styles.buttonContent}
									labelStyle={styles.buttonLabel}
								>
									CALCULAR
								</Button>

								{resultado ? (
									<View style={styles.resultContainer}>
										<Text style={styles.resultText}>{resultado}</Text>
									</View>
								) : null}

								{resultado ? (
									<Button
										mode="outlined"
										onPress={limpar}
										style={styles.clearButton}
										labelStyle={styles.clearButtonLabel}
									>
										LIMPAR
									</Button>
								) : null}
							</Card.Content>
						</Card>
					</View>
				</SafeAreaView>
			</SafeAreaProvider>
		</PaperProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#F5F5F5',
	},
	header: {
		backgroundColor: '#7B2CBF',
		elevation: 4,
	},
	headerTitle: {
		color: 'white',
		fontSize: 20,
		fontWeight: 'bold',
	},
	content: {
		flex: 1,
		padding: 16,
	},
	card: {
		elevation: 4,
		backgroundColor: 'white',
	},
	input: {
		marginBottom: 16,
		backgroundColor: 'white',
	},
	button: {
		backgroundColor: '#7B2CBF',
		marginTop: 8,
		marginBottom: 16,
	},
	buttonContent: {
		paddingVertical: 8,
	},
	buttonLabel: {
		fontSize: 16,
		fontWeight: 'bold',
		color: 'white',
	},
	clearButton: {
		borderColor: '#7B2CBF',
		marginTop: 8,
	},
	clearButtonLabel: {
		color: '#7B2CBF',
		fontSize: 14,
	},
	resultContainer: {
		alignItems: 'center',
		marginVertical: 16,
		padding: 16,
		backgroundColor: '#F8F8F8',
		borderRadius: 8,
	},
	resultText: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#333',
		textAlign: 'center',
	},
});
