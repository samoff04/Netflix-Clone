export interface UserProfile {
  id: string;
  user_id: string;
  name: string;
  avatar: string;
  is_kids: boolean;
  created_at: string;
}

export const AVATARS = [
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Mia",
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Leo",
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe",
  "https://api.dicebear.com/9.x/avataaars/svg?seed=Max",
];