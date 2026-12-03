import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {

  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState<boolean>(false)
  const [scannedData, setScannedData] = useState<string | null>(null)





  if (!permission) {
    // Camera permissions are still loading.
    return <View />
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    )
  }

  function barCodeScanned({ data }: BarcodeScanningResult) {
    if (!scanned) {
      setScanned(true)
      setScannedData(data)
    }
  }

  function resetScanner() {
    setScanned(false)
    setScannedData(null)
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : barCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8']
        }}
      />
      {scanned && scannedData && (
        <>
          <Text style={styles.text}>Barcode: {scannedData}</Text>
          <Button title="Scan Again" onPress={resetScanner} />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});