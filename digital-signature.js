
const crypto = require('node:crypto');

// 1. Generate RSA Key Pair
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicExponent: 0x10001
});

// 2. Original Document
const document = 'Employment Contract - Ahmed';

// 3. Create Digital Signature
const signature = crypto.sign(
    'sha256',
    Buffer.from(document),
    {
        key: privateKey,
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto.constants.RSA_PSS_SALTLEN_MAX_SIGN
    }
);

// Display signature
console.log('Digital Signature:');
console.log(signature.toString('base64'));

// 4. Verify Digital Signature
const isValid = crypto.verify(
    'sha256',
    Buffer.from(document),
    {
        key: publicKey,
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto.constants.RSA_PSS_SALTLEN_MAX_SIGN
    },
    signature
);

console.log('Verification Result:', isValid);
console.log(isValid ? 'Signature is valid!' : 'Invalid signature!');
