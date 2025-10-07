import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native';

// 1) defina a interface do profile
interface Profile {
  nome: string;
  dataNascimento: string;
  cidade: string;
  estado: string;
  pais: string;
  estadoCivil: string;
  email: string;
}

export default function ProfileScreen(): React.ReactElement {
  // 2) tipando o useState
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [profile, setProfile] = useState<Profile>({
    nome: 'Lucas Andrade',
    dataNascimento: '01/01/1990',
    cidade: 'São Paulo',
    estado: 'SP',
    pais: 'Brasil',
    estadoCivil: 'Solteiro',
    email: 'lucas@email.com',
  });

  // 3) tipando key como keyof Profile evita o erro de indexação
  const handleChange = (key: keyof Profile, value: string) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  // 4) lista de campos tipada para mapear (mantém tipagem segura)
  const FIELDS: Array<{ label: string; key: keyof Profile }> = [
    { label: 'Data de Nascimento', key: 'dataNascimento' },
    { label: 'Cidade', key: 'cidade' },
    { label: 'Estado', key: 'estado' },
    { label: 'País', key: 'pais' },
    { label: 'Estado Civil', key: 'estadoCivil' },
    { label: 'E-mail', key: 'email' },
  ];

  const handleSave = () => {
    setIsEditing(false);
    console.log('Perfil atualizado:', profile);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: 'https://i.pravatar.cc/150?img=3' }} style={styles.avatar} />

        <Text style={styles.name}>{profile.nome}</Text>

        {FIELDS.map(({ label, key }) => (
          <View key={key} style={styles.infoGroup}>
            <Text style={styles.label}>{label}:</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={profile[key]}
                onChangeText={(text) => handleChange(key, text)}
                placeholder={label}
                placeholderTextColor="#ccc"
              />
            ) : (
              <Text style={styles.value}>{profile[key]}</Text>
            )}
          </View>
        ))}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: isEditing ? '#2ecc71' : '#f0a818' }]}
          onPress={isEditing ? handleSave : () => setIsEditing(true)}
        >
          <Text style={styles.buttonText}>{isEditing ? 'Salvar' : 'Editar'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#7890a8', padding: 24 },
  card: { width: '100%', maxWidth: 400, backgroundColor: '#304878', borderRadius: 12, padding: 32, alignItems: 'center', borderWidth: 1, borderColor: '#304878', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 16, borderWidth: 2, borderColor: '#f0a818' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 16 },
  infoGroup: { flexDirection: 'row', marginBottom: 8, width: '100%', justifyContent: 'flex-start', alignItems: 'center' },
  label: { color: '#f0a818', fontWeight: 'bold', width: 140 },
  value: { color: '#fff', flex: 1 },
  input: { flex: 1, color: '#fff', borderBottomWidth: 1, borderBottomColor: '#f0a818', paddingVertical: 2 },
  button: { marginTop: 20, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});