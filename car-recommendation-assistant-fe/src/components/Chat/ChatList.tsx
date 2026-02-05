import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import { ChatMessage } from '../../models/types';
import { ChatBubble } from './ChatBubble';
import { CarRecommendationCard } from '../Cards/CarRecommendationCard';

interface ChatListProps {
  messages: ChatMessage[];
  onOptionPress?: (option: string) => void;
}

export const ChatList: React.FC<ChatListProps> = ({ messages, onOptionPress }) => {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
          <View>
             <ChatBubble message={item} />
             
             {item.options && item.options.length > 0 && (
                 <View style={styles.optionsContainer}>
                     {item.options.map((option, idx) => (
                         <Chip 
                            key={idx} 
                            mode="outlined" 
                            onPress={() => onOptionPress?.(option)}
                            style={styles.optionChip}
                         >
                             {option}
                         </Chip>
                     ))}
                 </View>
             )}

             {item.recommendations && item.recommendations.length > 0 && (
                 <FlatList
                    horizontal
                    data={item.recommendations}
                    keyExtractor={(car) => car.id}
                    renderItem={({ item: car, index }) => (
                        <View style={{ width: 300, paddingRight: 10 }}>
                            <CarRecommendationCard car={car} rank={index + 1} />
                        </View>
                    )}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
                 />
             )}
          </View>
      )}
      contentContainerStyle={styles.contentContainer}
      inverted={false}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: 16,
  },
  optionsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      paddingHorizontal: 16,
      marginBottom: 8,
      marginTop: 4
  },
  optionChip: {
      borderColor: '#6200ee' 
  }
});
