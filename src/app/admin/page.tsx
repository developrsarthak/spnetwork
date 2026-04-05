'use client';

import { useState, useRef, useEffect } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFirestore, useCollection, useUser, useDoc, useMemoFirebase } from "@/firebase";
import { collection, doc, query, orderBy } from "firebase/firestore";
import { ShieldCheck, Plus, Trash2, Edit, Save, Ticket, Users, Store, ExternalLink, Upload, Loader2, Newspaper, ShoppingCart, Clock, User as UserIcon } from "lucide-react";
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import Image from 'next/image';
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "rg6636016@gmail.com";
const IMGBB_API_KEY = "50743b396927b48d764ee35ba09d22a9";

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const adminRoleRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleRef);

  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const voteQuery = useMemoFirebase(() => query(collection(firestore, 'vote_links'), orderBy('order', 'asc')), [firestore]);
  const storeQuery = useMemoFirebase(() => query(collection(firestore, 'store_items'), orderBy('order', 'asc')), [firestore]);
  const postsQuery = useMemoFirebase(() => query(collection(firestore, 'posts'), orderBy('createdAt', 'desc')), [firestore]);
  const couponsQuery = useMemoFirebase(() => collection(firestore, 'coupons'), [firestore]);
  const ordersQuery = useMemoFirebase(() => query(collection(firestore, 'orders'), orderBy('createdAt', 'desc')), [firestore]);

  const { data: staff } = useCollection(staffQuery);
  const { data: votes } = useCollection(voteQuery);
  const { data: storeItems } = useCollection(storeQuery);
  const { data: posts } = useCollection(postsQuery);
  const { data: coupons } = useCollection(couponsQuery);
  const { data: orders, isLoading: isOrdersLoading } = useCollection(ordersQuery);

  if (isUserLoading || isAdminRoleLoading) return <div className="min-h-screen bg-black flex items-center justify-center text-primary font-bold uppercase tracking-widest animate-pulse">Verifying Identity...</div>;
  
  const hasAccess = user?.email === ADMIN_EMAIL || !!adminRole;

  if (!user || !hasAccess) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] max-w-lg border-red-500/20"
        >
          <h2 className="text-3xl md:text-4xl font-black uppercase text-red-500 mb-4 tracking-tighter">Access Denied</h2>
          <p className="text-white/60 mb-8 font-medium leading-relaxed">You do not have permission to access the management console.</p>
          <Button asChild variant="outline" className="rounded-xl px-8 h-12 border-white/10 hover:bg-white/5 transition-colors">
            <Link href="/">Return Home</Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleAddStaff = () => {
    const id = doc(collection(firestore, 'staff_members')).id;
    setDocumentNonBlocking(doc(firestore, 'staff_members', id), {
      id,
      name: 'NewPlayer',
      role: 'Helper',
      avatarUrl: '',
      skinSource: 'minecraft',
      viewType: 'body',
      order: (staff?.length || 0) + 1
    }, { merge: true });
    toast({ title: "Staff member added!" });
  };

  const handleAddPost = () => {
    const id = doc(collection(firestore, 'posts')).id;
    setDocumentNonBlocking(doc(firestore, 'posts', id), {
      id,
      title: 'New Announcement',
      content: 'Enter post content here...',
      imageUrl: '',
      authorId: user.uid,
      createdAt: new Date().toISOString(),
      isPublished: true
    }, { merge: true });
    toast({ title: "News post draft created!" });
  };

  const handleAddCoupon = () => {
    const id = doc(collection(firestore, 'coupons')).id;
    setDocumentNonBlocking(doc(firestore, 'coupons', id), {
      id,
      code: 'NEWCODE',
      discountPercent: 10,
      isActive: true
    }, { merge: true });
    toast({ title: "Coupon created!" });
  };

  const handleAddVoteLink = () => {
    const id = doc(collection(firestore, 'vote_links')).id;
    setDocumentNonBlocking(doc(firestore, 'vote_links', id), {
      id,
      title: 'New Vote Site',
      url: 'https://example.com',
      order: (votes?.length || 0) + 1
    }, { merge: true });
    toast({ title: "Vote link added!" });
  };

  const handleAddStoreItem = (type: string, category: string = 'lifesteal') => {
    const id = doc(collection(firestore, 'store_items')).id;
    setDocumentNonBlocking(doc(firestore, 'store_items', id), {
      id,
      name: 'New Item',
      price: '0₹',
      category: category,
      type,
      features: [],
      color: 'text-primary',
      order: (storeItems?.length || 0) + 1,
      isPopular: false
    }, { merge: true });
    toast({ title: `New ${type} added to ${category}!` });
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-24 md:pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
          >
            <div className="flex items-center gap-4 md:gap-6">
              <div className="size-12 md:size-16 rounded-2xl md:rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-2xl border border-primary/20">
                <ShieldCheck className="size-6 md:size-8" />
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase font-headline tracking-tighter">
                  Management <span className="text-primary">Panel</span>
                </h1>
                <p className="text-white/40 font-bold uppercase tracking-widest text-[9px] mt-1">Console v2.1</p>
              </div>
            </div>
          </motion.div>

          <Tabs defaultValue="staff" className="w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1 mb-8 h-14 rounded-2xl overflow-x-auto justify-start no-scrollbar w-full">
              <TabsTrigger value="staff" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <Users className="size-4" /> Staff
              </TabsTrigger>
              <TabsTrigger value="news" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <Newspaper className="size-4" /> News
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <ShoppingCart className="size-4" /> Orders
              </TabsTrigger>
              <TabsTrigger value="coupons" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <Ticket className="size-4" /> Coupons
              </TabsTrigger>
              <TabsTrigger value="votes" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <ExternalLink className="size-4" /> Votes
              </TabsTrigger>
              <TabsTrigger value="store" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-4 md:px-6 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-2 shrink-0">
                <Store className="size-4" /> Store
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="staff">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-6 md:p-8 border-b border-white/5">
                      <CardTitle className="text-xl font-black uppercase">Staff Roster</CardTitle>
                      <Button onClick={handleAddStaff} size="sm" className="bg-primary text-black font-black uppercase rounded-xl">
                        <Plus className="size-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-4 md:p-8 space-y-4">
                      {staff?.map((s) => (
                        <AdminItemRow 
                          key={s.id} 
                          item={s} 
                          collectionName="staff_members" 
                          fields={[
                            { name: 'name', type: 'text', label: 'IGN' },
                            { name: 'role', type: 'text', label: 'Role' },
                            { 
                              name: 'viewType', 
                              type: 'select', 
                              label: 'View',
                              options: [
                                { label: 'Avatar', value: 'avatar' },
                                { label: 'Head', value: 'head' },
                                { label: 'Body', value: 'body' },
                                { label: 'Full', value: 'player' }
                              ]
                            },
                            { name: 'order', type: 'number', label: 'Priority' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Other tabs follow same pattern of Card and AdminItemRow */}
              <TabsContent value="news">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-6 md:p-8 border-b border-white/5">
                      <CardTitle className="text-xl font-black uppercase">Announcements</CardTitle>
                      <Button onClick={handleAddPost} size="sm" className="bg-primary text-black font-black uppercase rounded-xl">
                        <Plus className="size-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-4 md:p-8 space-y-4">
                      {posts?.map((p) => (
                        <AdminItemRow 
                          key={p.id} 
                          item={p} 
                          collectionName="posts" 
                          fields={[
                            { name: 'title', type: 'text', label: 'Title' },
                            { name: 'isPublished', type: 'boolean', label: 'Live' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="orders">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2rem] overflow-hidden">
                    <CardHeader className="p-6 md:p-8 border-b border-white/5">
                      <CardTitle className="text-xl font-black uppercase">Recent Orders</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader className="bg-white/5">
                            <TableRow className="border-white/5 hover:bg-transparent">
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest px-6">Player</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Item</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Price</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Date</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {orders?.map((order) => (
                              <TableRow key={order.id} className="border-white/5 hover:bg-white/5">
                                <TableCell className="px-6">
                                  <span className="font-black text-xs">{order.username}</span>
                                </TableCell>
                                <TableCell className="font-bold text-xs">{order.itemName}</TableCell>
                                <TableCell className="font-black text-primary text-xs">{order.price}</TableCell>
                                <TableCell className="text-[10px] text-white/40 uppercase font-bold">
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="store">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2rem] overflow-hidden">
                    <CardHeader className="flex flex-col md:flex-row items-center justify-between p-6 md:p-8 border-b border-white/5 gap-4">
                      <CardTitle className="text-xl font-black uppercase">Inventory</CardTitle>
                      <div className="flex flex-wrap justify-center gap-2">
                        <Button onClick={() => handleAddStoreItem('ranks')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[9px] uppercase font-bold">Add Rank</Button>
                        <Button onClick={() => handleAddStoreItem('coins')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[9px] uppercase font-bold">Add Coins</Button>
                        <Button onClick={() => handleAddStoreItem('offers')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[9px] uppercase font-bold">Add Offer</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 md:p-8 space-y-4">
                      {storeItems?.map((item) => (
                        <AdminItemRow 
                          key={item.id} 
                          item={item} 
                          collectionName="store_items" 
                          fields={[
                            { name: 'name', type: 'text', label: 'Name' },
                            { name: 'price', type: 'text', label: 'Price' },
                            { name: 'category', type: 'text', label: 'Cat' },
                            { name: 'order', type: 'number', label: 'Pos' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function AdminItemRow({ item, collectionName, fields }: any) {
  const firestore = useFirestore();
  const [isEditing, setIsEditing] = useState(false);
  const [data, setData] = useState({ ...item });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleSave = () => {
    setDocumentNonBlocking(doc(firestore, collectionName, item.id), data, { merge: true });
    setIsEditing(false);
    toast({ title: "Updated!" });
  };

  const handleDelete = () => {
    if (confirm('Delete this?')) {
      deleteDocumentNonBlocking(doc(firestore, collectionName, item.id));
      toast({ variant: "destructive", title: "Removed" });
    }
  };

  const getPreview = () => {
    if (collectionName === 'staff_members') {
      const ign = (data.name || 'Steve').trim();
      const type = data.viewType || 'head';
      return `https://mc-heads.net/${type}/${ign}/200`;
    }
    return null;
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-end gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
      {collectionName === 'staff_members' && (
        <div className="size-12 rounded-xl bg-black/40 border border-white/5 overflow-hidden flex items-center justify-center shrink-0 mx-auto sm:mx-0">
          <Image 
            src={getPreview() || "https://picsum.photos/seed/p/100/100"} 
            alt="P" 
            width={40} 
            height={40}
            className="object-contain"
            unoptimized
          />
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
        {fields.map((field: any) => (
          <div key={field.name} className="space-y-1.5">
            <Label className="text-[8px] uppercase font-black text-white/30 tracking-widest">{field.label}</Label>
            {field.type === 'boolean' ? (
              <div className="h-10 flex items-center">
                <Switch 
                  checked={data[field.name]} 
                  onCheckedChange={(checked) => setData({ ...data, [field.name]: checked })}
                  disabled={!isEditing}
                />
              </div>
            ) : field.type === 'select' ? (
              <Select 
                value={data[field.name]} 
                onValueChange={(val) => setData({ ...data, [field.name]: val })}
                disabled={!isEditing}
              >
                <SelectTrigger className="bg-black/40 border-white/5 h-10 text-xs rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-white/10 text-white">
                  {field.options.map((opt: any) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input 
                type={field.type}
                value={data[field.name]} 
                onChange={(e) => setData({ ...data, [field.name]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
                className="bg-black/40 border-white/5 h-10 text-xs rounded-xl"
                disabled={!isEditing}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 justify-center sm:justify-end">
        {isEditing ? (
          <Button size="icon" variant="ghost" className="size-10 text-green-400" onClick={handleSave}>
            <Save className="size-4" />
          </Button>
        ) : (
          <Button size="icon" variant="ghost" className="size-10 text-blue-400" onClick={() => setIsEditing(true)}>
            <Edit className="size-4" />
          </Button>
        )}
        <Button size="icon" variant="ghost" className="size-10 text-red-400" onClick={handleDelete}>
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
}