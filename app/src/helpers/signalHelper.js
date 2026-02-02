import signal from "signal-protocol-react-native";
import {eddsa as EdDSA } from 'elliptic'
const KeyHelper = signal.KeyHelper;

async function generateRegistrationId() {
  await KeyHelper.ensureSecure();
  return KeyHelper.generateRegistrationId();
}
function generateKeyPair() {
  const ec = new EdDSA('ed25519');
  const keyPair = ec.keyFromSecret('');
  const pubKey = keyPair.getPublic();
  const privKey = keyPair.getPrivate();
  console.log('pubKey', pubKey);
  console.log('privKey', privKey);
  return {pubKey, privKey};
}
function generatePreKey(registrationId) {
  return {
    keyId: registrationId,
    keyPair: generateKeyPair()
  }
}
function signature(privKey, pubKey) {
  return privKey.sign(pubKey).toDER('hex');
}
function generateSignedPreKey(identityKeyPair, signedKeyId) {
  const keyPair = generateKeyPair();
  const sig = signature(identityKeyPair.privKey, keyPair.pubKey);
  return {
    keyId: signedKeyId,
    keyPair,
    signature: sig
  }
}
module.exports = {
  generateRegistrationId,
  generateKeyPair,
  generatePreKey,
  generateSignedPreKey
};
