import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spot, SpotEvent } from '../types';

const initialSpots: Spot[] = [
  {
    id: '1',
    name: 'Central Park Rooftop Garden',
    description: 'Hidden rooftop garden with amazing city views. Perfect for sunset photos and quiet reflection.',
    category: 'Nature',
    rating: 4.8,
    reviewCount: 127,
    distance: '0.8 km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    tags: ['Sunset', 'Quiet', 'Photography', 'Nature'],
    createdBy: {
      name: 'UrbanExplorer',
      avatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=50&h=50&fit=crop&crop=face',
    },
    coordinates: {
      latitude: 40.7829,
      longitude: -73.9654,
    },
    // Phase 2: Enhanced Spot Features
    isVerified: true,
    verificationBadge: 'Verified by Vybe Team',
    featuredUntil: '2024-12-31',
    specialEvents: [
      {
        id: 'event1',
        name: 'Sunset Photography Meetup',
        description: 'Join fellow photographers for the perfect golden hour shots',
        startDate: '2024-01-15',
        endDate: '2024-01-15',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
        participants: 15,
        maxParticipants: 25,
      },
    ],
  },
  {
    id: '2',
    name: 'Brooklyn Coffee Collective',
    description: 'Artisanal coffee shop with rotating local roasters. Great workspace and community vibe.',
    category: 'Cafe',
    rating: 4.6,
    reviewCount: 89,
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    tags: ['Coffee', 'Work', 'Community', 'Local'],
    createdBy: {
      name: 'CoffeeExplorer',
      avatar: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=50&h=50&fit=crop&crop=face',
    },
    coordinates: {
      latitude: 40.7182,
      longitude: -73.9584,
    },
    // Phase 2: Enhanced Spot Features
    isVerified: false,
    verificationBadge: '',
    featuredUntil: undefined,
    specialEvents: [],
  },
  {
    id: '3',
    name: 'Manhattan Street Art Gallery',
    description: 'Outdoor street art gallery featuring local and international artists. New murals every month.',
    category: 'Art',
    rating: 4.9,
    reviewCount: 203,
    distance: '2.1 km',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
    tags: ['Art', 'Street Art', 'Culture', 'Photography'],
    createdBy: {
      name: 'ArtLover',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
    },
    coordinates: {
      latitude: 40.7505,
      longitude: -73.9934,
    },
    // Phase 2: Enhanced Spot Features
    isVerified: true,
    verificationBadge: 'Verified by Vybe Team',
    featuredUntil: '2024-12-31',
    specialEvents: [
      {
        id: 'event2',
        name: 'Street Art Walking Tour',
        description: 'Guided tour of the latest street art installations',
        startDate: '2024-01-20',
        endDate: '2024-01-20',
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
        participants: 28,
        maxParticipants: 30,
      },
    ],
  },
];

const categories = ['All', 'Cafe', 'Viewpoint', 'Nature', 'Art', 'Food'];

export default function DiscoverScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [spots, setSpots] = useState<Spot[]>(initialSpots);
  const [favoriteSpots, setFavoriteSpots] = useState<Set<string>>(new Set());

  const handleAddSpot = () => {
    Alert.alert(
      'Add New Spot',
      'This feature will allow you to add new amazing locations to the Vybe community!',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleToggleFavorite = (spotId: string) => {
    setFavoriteSpots(prev => {
      const newSet = new Set(prev);
      if (newSet.has(spotId)) {
        newSet.delete(spotId);
        Alert.alert('Removed from Favorites', 'Spot removed from your favorites.');
      } else {
        newSet.add(spotId);
        Alert.alert('Added to Favorites! ❤️', 'Spot added to your favorites.');
      }
      return newSet;
    });
  };

  const handleSpotPress = (spot: Spot) => {
    let details = `${spot.description}\n\nRating: ${spot.rating}/5 (${spot.reviewCount} reviews)\nDistance: ${spot.distance}`;
    
    if (spot.isVerified) {
      details += `\n✅ ${spot.verificationBadge}`;
    }
    
    if (spot.featuredUntil) {
      details += `\n⭐ Featured until ${spot.featuredUntil}`;
    }
    
    if (spot.specialEvents.length > 0) {
      details += `\n🎉 ${spot.specialEvents.length} special event(s)`;
    }

    Alert.alert(
      spot.name,
      details,
      [
        { text: 'Close', style: 'cancel' },
        { text: 'Get Directions', onPress: () => Alert.alert('Directions', 'This would open maps with directions to the spot!') },
        { text: 'Share', onPress: () => Alert.alert('Shared! 📤', `Shared "${spot.name}" with your friends.`) }
      ]
    );
  };

  const handleEventPress = (event: SpotEvent, spotName: string) => {
    Alert.alert(
      event.name,
      `${event.description}\n\nDate: ${event.startDate}\nParticipants: ${event.participants}/${event.maxParticipants}\n\nWould you like to join this event?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Join Event', 
          onPress: () => Alert.alert('Event Joined! 🎉', `You're now part of "${event.name}" at ${spotName}!`) 
        }
      ]
    );
  };

  const handleVerifySpot = (spot: Spot) => {
    if (spot.isVerified) {
      Alert.alert('Already Verified', 'This spot is already verified by the Vybe team!');
    } else {
      Alert.alert(
        'Request Verification',
        'Submit this spot for verification? Verified spots get special badges and increased visibility.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Submit', 
            onPress: () => Alert.alert('Verification Requested! 📝', 'Your verification request has been submitted. We\'ll review it within 48 hours.') 
          }
        ]
      );
    }
  };

  const getFilteredSpots = () => {
    let filtered = spots;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(spot => spot.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(spot =>
        spot.name.toLowerCase().includes(query) ||
        spot.description.toLowerCase().includes(query) ||
        spot.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    return filtered;
  };

  const filteredSpots = getFilteredSpots();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Discover Spots</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddSpot}>
          <Ionicons name="add" size={20} color="white" />
          <Text style={styles.addButtonText}>Add Spot</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search spots, tags, or descriptions..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.selectedCategoryButton,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.selectedCategoryText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Spots Container */}
      <View style={styles.spotsContainer}>
        {filteredSpots.length === 0 ? (
          <View style={styles.noResults}>
            <Ionicons name="search" size={48} color="#ccc" />
            <Text style={styles.noResultsText}>No spots found</Text>
            <Text style={styles.noResultsSubtext}>Try adjusting your search or category filter</Text>
          </View>
        ) : (
          filteredSpots.map((spot) => {
            const isFavorite = favoriteSpots.has(spot.id);
            
            return (
              <TouchableOpacity
                key={spot.id}
                style={styles.spotCard}
                onPress={() => handleSpotPress(spot)}
              >
                <View style={styles.spotImageContainer}>
                  <Image source={{ uri: spot.image }} style={styles.spotImage} />
                  
                  {/* Phase 2: Verification Badge */}
                  {spot.isVerified && (
                    <View style={styles.verificationBadge}>
                      <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                      <Text style={styles.verificationText}>Verified</Text>
                    </View>
                  )}
                  
                  {/* Phase 2: Featured Badge */}
                  {spot.featuredUntil && (
                    <View style={styles.featuredBadge}>
                      <Ionicons name="star" size={16} color="#FFD700" />
                      <Text style={styles.featuredText}>Featured</Text>
                    </View>
                  )}
                  
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => handleToggleFavorite(spot.id)}
                  >
                    <Ionicons
                      name={isFavorite ? "heart" : "heart-outline"}
                      size={20}
                      color={isFavorite ? "#EF4444" : "white"}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.spotContent}>
                  <View style={styles.spotHeader}>
                    <Text style={styles.spotName}>{spot.name}</Text>
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={16} color="#FFD700" />
                      <Text style={styles.ratingText}>{spot.rating}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.spotDescription}>{spot.description}</Text>
                  
                  <View style={styles.spotMeta}>
                    <View style={[styles.categoryTag, { backgroundColor: getCategoryColor(spot.category) }]}>
                      <Text style={styles.categoryTagText}>{spot.category}</Text>
                    </View>
                    <Text style={styles.distanceText}>{spot.distance}</Text>
                  </View>
                  
                  <View style={styles.spotFooter}>
                    <View style={styles.creatorInfo}>
                      <Image source={{ uri: spot.createdBy.avatar }} style={styles.creatorAvatar} />
                      <Text style={styles.creatorName}>by {spot.createdBy.name}</Text>
                    </View>
                    
                    {/* Phase 2: Action Buttons */}
                    <View style={styles.actionButtons}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleVerifySpot(spot)}
                      >
                        <Ionicons name="shield-checkmark" size={16} color="#666" />
                      </TouchableOpacity>
                      
                      <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="share" size={16} color="#666" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                {/* Phase 2: Special Events */}
                {spot.specialEvents.length > 0 && (
                  <View style={styles.eventsContainer}>
                    <Text style={styles.eventsTitle}>Special Events</Text>
                    {spot.specialEvents.map((event) => (
                      <TouchableOpacity
                        key={event.id}
                        style={styles.eventCard}
                        onPress={() => handleEventPress(event, spot.name)}
                      >
                        <Image source={{ uri: event.image }} style={styles.eventImage} />
                        <View style={styles.eventInfo}>
                          <Text style={styles.eventName}>{event.name}</Text>
                          <Text style={styles.eventDescription}>{event.description}</Text>
                          <View style={styles.eventMeta}>
                            <Text style={styles.eventDate}>{event.startDate}</Text>
                            <Text style={styles.eventParticipants}>
                              {event.participants}/{event.maxParticipants} participants
                            </Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Cafe':
      return '#F97316';
    case 'Viewpoint':
      return '#3B82F6';
    case 'Nature':
      return '#10B981';
    case 'Art':
      return '#8B5CF6';
    case 'Food':
      return '#EF4444';
    default:
      return '#6B7280';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 6,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  selectedCategoryButton: {
    backgroundColor: '#000',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
  },
  selectedCategoryText: {
    color: 'white',
  },
  mapContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  mapPlaceholder: {
    backgroundColor: '#f5f5f5',
    height: 150,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginTop: 8,
  },
  mapSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  spotsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  spotCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  spotImageContainer: {
    position: 'relative',
  },
  spotImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  starIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  spotContent: {
    padding: 16,
  },
  spotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  spotName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    flex: 1,
    marginRight: 8,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryTagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  spotDescription: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 16,
  },
  spotMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  distanceText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  spotFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  creatorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  creatorName: {
    fontSize: 12,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 15,
  },
  eventsContainer: {
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  eventsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  eventImage: {
    width: 80,
    height: 80,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  eventInfo: {
    flex: 1,
    padding: 10,
  },
  eventName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  eventMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventDate: {
    fontSize: 12,
    color: '#666',
  },
  eventParticipants: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  verificationBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  verificationText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginLeft: 5,
  },
  featuredBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  featuredText: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '600',
    marginLeft: 5,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  noResultsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
});
