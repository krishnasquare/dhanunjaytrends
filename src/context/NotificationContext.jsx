import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const showNotification = useCallback((message, type = 'success') => {
        const id = Date.now();
        setNotifications(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            <div className="fixed bottom-24 right-8 z-[200] space-y-4 pointer-events-none">
                <AnimatePresence>
                    {notifications.map(n => (
                        <motion.div
                            key={n.id}
                            initial={{ opacity: 0, x: 50, scale: 0.8 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.8 }}
                            className="pointer-events-auto bg-primary-dark text-white px-6 py-4 rounded-sm shadow-2xl flex items-center gap-4 border border-gold/20 min-w-[300px]"
                        >
                            <CheckCircle className="text-gold" size={20} />
                            <div className="flex-1">
                                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold mb-1">Success</p>
                                <p className="text-sm font-medium">{n.message}</p>
                            </div>
                            <button 
                                onClick={() => setNotifications(prev => prev.filter(notif => notif.id !== n.id))}
                                className="text-white/40 hover:text-white transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </NotificationContext.Provider>
    );
};

export const useNotification = () => useContext(NotificationContext);
