import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getUser, signOut } from '../store/store';
import { RootState, AppDispatch } from '../store/store'; // Adjust according to your store setup

// Define the shape of the context
interface AuthContextType {
  loading: boolean;
  user: any; // Replace `any` with your actual User type/interface
  message: string | null;
  token: string | null;
  isAuthenticated: boolean;
  error: string | null;
  handleSignOut: () => void;
}

// Create context with default undefined value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define the props for the provider
interface AuthProviderProps {
  children: ReactNode;
}

// Provider component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch: AppDispatch = useDispatch();

  const { user, loading, message, token, isAuthenticated, error } = useSelector(
    (state: RootState) => state.user
  );

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  const handleSignOut = () => {
    dispatch(signOut());
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        user,
        message,
        token,
        isAuthenticated,
        error,
        handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
