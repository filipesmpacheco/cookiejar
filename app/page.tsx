"use client";

import React, { useState, useEffect } from 'react';
import { Product, Config, Notification, ViewMode } from '@/types';
import { getTheme } from '@/config/themes';
import { DEFAULT_CONFIG, MOCK_PRODUCTS } from '@/config/constants';
import { Header } from '@/components/Header';
import { DeadlineBanner } from '@/components/DeadlineBanner';
import { AdminDashboard } from '@/components/AdminDashboard';
import { ClientPortfolio } from '@/components/ClientPortfolio';
import { Toast } from '@/components/ui/Toast';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function NonnaLuApp() {
  // Mock user for development (Firebase not configured)
  const [user] = useState<any>({ uid: 'mock-user' });
  const [view, setView] = useState<ViewMode>('client');
  const [products, setProducts] = useState<Product[]>([]);
  const [config, setConfig] = useState<Config>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<Notification | null>(null);

  // Edit state for admin
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Current theme
  const currentTheme = getTheme(config.theme);

  // --- AUTHENTICATION & DATA LOADING (MOCK - Firebase not configured) ---
  useEffect(() => {
    // Mock: simulate user logged in
    setLoading(false);
    
    // In production with Firebase:
    // const initAuth = async () => {
    //   await signInAnonymously(auth);
    // };
    // initAuth();
    // const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    // return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    // Mock data for development
    setProducts(MOCK_PRODUCTS);
    setLoading(false);

    // In production with Firebase:
    // const productsRef = collection(db, 'artifacts', appId, 'public', 'data', 'products');
    // const q = query(productsRef);
    // const unsubProducts = onSnapshot(q, (snapshot) => {
    //   const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    //   items.sort((a, b) => a.title.localeCompare(b.title));
    //   setProducts(items);
    //   setLoading(false);
    // });
    // 
    // const configRef = doc(db, 'artifacts', appId, 'public', 'data', 'config', 'mainSettings');
    // const unsubConfig = onSnapshot(configRef, (docSnap) => {
    //   if (docSnap.exists()) setConfig(docSnap.data() as Config);
    // });
    // 
    // return () => {
    //   unsubProducts();
    //   unsubConfig();
    // };
  }, [user]);

  // --- ADMIN HANDLERS ---
  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    
    const formData = new FormData(e.currentTarget);
    const productData: Product = {
      id: editingProduct?.id || Date.now().toString(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      image: formData.get('image') as string,
      category: formData.get('category') as string,
      available: formData.get('available') === 'on'
    };

    try {
      // Mock implementation (no Firebase)
      if (editingProduct) {
        setProducts(products.map(p => p.id === editingProduct.id ? productData : p));
        showNotification("Produto atualizado com sucesso! (Mock - não salvo no Firebase)");
      } else {
        setProducts([...products, productData]);
        showNotification("Produto adicionado com sucesso! (Mock - não salvo no Firebase)");
      }
      setEditingProduct(null);
      setIsAddingNew(false);
      
      // In production with Firebase:
      // if (editingProduct) {
      //   await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', editingProduct.id), productData);
      // } else {
      //   await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'products'), productData);
      // }
    } catch (err) {
      showNotification("Erro ao salvar.", true);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      // Mock implementation
      setProducts(products.filter(p => p.id !== id));
      showNotification("Produto removido. (Mock - não removido do Firebase)");
      
      // In production with Firebase:
      // await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', id));
    }
  };

  const toggleAvailability = async (product: Product) => {
    // Mock implementation
    setProducts(products.map(p => p.id === product.id ? { ...p, available: !p.available } : p));
    
    // In production with Firebase:
    // await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', product.id), {
    //   available: !product.available
    // });
  };

  const handleConfigUpdate = async (newConfig: Partial<Config>) => {
    // Mock implementation
    setConfig({ ...config, ...newConfig });
    showNotification("Configurações da loja atualizadas! (Mock - não salvo no Firebase)");
    
    // In production with Firebase:
    // await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'config', 'mainSettings'), {
    //   ...config,
    //   ...newConfig
    // });
  };

  const showNotification = (msg: string, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- RENDERING ---
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={`min-h-screen ${currentTheme.colors.bg} font-sans transition-colors duration-500`}>
      {/* NOTIFICATION TOAST */}
      {notification && <Toast notification={notification} />}

      {/* HEADER */}
      <Header view={view} setView={setView} theme={currentTheme} />

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* DEADLINE BANNER */}
        <DeadlineBanner config={config} theme={currentTheme} />

        {/* CONDITIONAL VIEW */}
        {view === 'admin' ? (
          <AdminDashboard
            products={products}
            config={config}
            theme={currentTheme}
            editingProduct={editingProduct}
            isAddingNew={isAddingNew}
            onConfigUpdate={handleConfigUpdate}
            onToggleAvailability={toggleAvailability}
            onEditProduct={setEditingProduct}
            onDeleteProduct={handleDelete}
            onSaveProduct={handleSaveProduct}
            onCancelEdit={() => { setEditingProduct(null); setIsAddingNew(false); }}
            onAddNew={() => setIsAddingNew(true)}
          />
        ) : (
          <ClientPortfolio
            products={products}
            config={config}
            theme={currentTheme}
          />
        )}
      </main>
    </div>
  );
}