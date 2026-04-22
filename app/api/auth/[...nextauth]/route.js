'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { collection, getDocs, doc, updateDoc, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const usersData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
    } catch (error) {
      toast.error('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const updateUserPlan = async (userId, newPlan) => {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        plan: newPlan,
        credits: newPlan === 'vip' ? 50000 : newPlan === 'high' ? 10000 : newPlan === 'medium' ? 5000 : 1000
      });
      toast.success(`User upgraded to ${newPlan.toUpperCase()}`);
      fetchUsers();
    } catch (error) {
      toast.error('Error updating plan');
    }
  };

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(search.to