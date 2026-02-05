import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Card, Text, Chip, Button, useTheme, Divider } from 'react-native-paper';
import { Car } from '../../models/types';

interface CarRecommendationCardProps {
  car: Car;
  rank?: number;
}

export const CarRecommendationCard: React.FC<CarRecommendationCardProps> = ({ car, rank }) => {
  const theme = useTheme();

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Cover source={{ uri: car.imageUrl || 'https://placehold.co/600x400/png' }} />
      <Card.Content style={styles.content}>
        <View style={styles.header}>
            <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>{car.make} {car.model}</Text>
            <Text variant="titleMedium" style={{ color: theme.colors.primary }}>₹{car.price.toLocaleString('en-IN')}</Text>
        </View>
        <Text variant="bodyMedium" style={{ color: theme.colors.outline, marginTop: 4 }}>
            {car.year} • {car.type} • {car.fuel}
        </Text>
        
        <Divider style={styles.divider} />
        
        <Text variant="labelLarge" style={{ marginBottom: 8 }}>Why this car?</Text>
        <Text variant="bodyMedium" style={{ marginBottom: 12 }} numberOfLines={4} ellipsizeMode="tail">{car.matchReason}</Text>

        <View style={styles.chipContainer}>
          {car.features.map((feature, index) => (
            <Chip key={index} style={styles.chip} textStyle={{ fontSize: 12 }}>{feature}</Chip>
          ))}
        </View>
      </Card.Content>
      <Card.Actions>
        <Button mode="contained" onPress={() => {}}>View Details</Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    marginHorizontal: 4,
    backgroundColor: '#fff',
  },
  content: {
    marginTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  divider: {
      marginVertical: 12
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8
  },
  chip: {
    backgroundColor: '#f0f0f0',
  }
});
