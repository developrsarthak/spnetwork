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
          className="glass-card p-12 rounded-[2.5rem] max-w-lg border-red-500/20"
        >
          <h2 className="text-4xl font-black uppercase text-red-500 mb-4 tracking-tighter">Access Denied</h2>
          <p className="text-white/60 mb-8 font-medium leading-relaxed">You do not have permission to access the management console. This area is reserved for the network owner and authorized staff.</p>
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

  const handleAddStoreItem = (type: 'rank' | 'coins' | 'offers', category: string = 'lifesteal') => {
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
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16"
          >
            <div className="flex items-center gap-6">
              <div className="size-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-2xl border border-primary/20">
                <ShieldCheck className="size-8" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-black uppercase font-headline tracking-tighter">
                  Management <span className="text-primary">Panel</span>
                </h1>
                <p className="text-white/40 font-bold uppercase tracking-widest text-[10px] mt-2">Network Control Interface v2.0</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button asChild variant="outline" className="rounded-xl border-white/10 hover:bg-white/5">
                <Link href="/" className="gap-2"><ExternalLink className="size-4" /> View Live Site</Link>
              </Button>
            </div>
          </motion.div>

          <Tabs defaultValue="staff" className="w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1 mb-12 h-14 rounded-2xl overflow-x-auto justify-start no-scrollbar">
              <TabsTrigger value="staff" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <Users className="size-4" /> Staff
              </TabsTrigger>
              <TabsTrigger value="news" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <Newspaper className="size-4" /> News
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <ShoppingCart className="size-4" /> Orders
              </TabsTrigger>
              <TabsTrigger value="coupons" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <Ticket className="size-4" /> Coupons
              </TabsTrigger>
              <TabsTrigger value="votes" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <ExternalLink className="size-4" /> Votes
              </TabsTrigger>
              <TabsTrigger value="store" className="rounded-xl font-black uppercase tracking-widest text-xs px-6 data-[state=active]:bg-primary data-[state=active]:text-black gap-2">
                <Store className="size-4" /> Store
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="staff">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="font-black uppercase tracking-tighter">Team Roster</CardTitle>
                      <Button onClick={handleAddStaff} size="sm" className="bg-primary text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">
                        <Plus className="size-4 mr-2" /> Add Staff
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                      {staff?.map((s) => (
                        <AdminItemRow 
                          key={s.id} 
                          item={s} 
                          collectionName="staff_members" 
                          fields={[
                            { name: 'name', type: 'text', label: 'Minecraft IGN' },
                            { name: 'role', type: 'text', label: 'Role' },
                            { 
                              name: 'skinSource', 
                              type: 'select', 
                              label: 'Skin Source',
                              options: [
                                { label: 'Minecraft (MCFA)', value: 'minecraft' },
                                { label: 'Custom Upload', value: 'custom' }
                              ]
                            },
                            { 
                              name: 'viewType', 
                              type: 'select', 
                              label: 'Skin View',
                              options: [
                                { label: 'Face (Avatar)', value: 'avatar' },
                                { label: '3D Head', value: 'head' },
                                { label: '3D Body (Bust)', value: 'body' },
                                { label: 'Full Front (Full)', value: 'player' }
                              ]
                            },
                            { name: 'avatarUrl', type: 'image', label: 'Custom Image URL' },
                            { name: 'order', type: 'number', label: 'Priority' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="news">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="font-black uppercase tracking-tighter">Announcements</CardTitle>
                      <Button onClick={handleAddPost} size="sm" className="bg-primary text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">
                        <Plus className="size-4 mr-2" /> Create News
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                      {posts?.map((p) => (
                        <AdminItemRow 
                          key={p.id} 
                          item={p} 
                          collectionName="posts" 
                          fields={[
                            { name: 'title', type: 'text', label: 'Title' },
                            { name: 'content', type: 'text', label: 'Content' },
                            { name: 'imageUrl', type: 'image', label: 'Banner Image' },
                            { name: 'isPublished', type: 'boolean', label: 'Published' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="orders">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8 border-b border-white/5">
                      <CardTitle className="font-black uppercase tracking-tighter">Purchase History</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                      {isOrdersLoading ? (
                        <div className="flex justify-center p-12">
                          <Loader2 className="size-8 animate-spin text-primary" />
                        </div>
                      ) : orders?.length === 0 ? (
                        <div className="text-center py-12 text-white/20 font-black uppercase tracking-widest">No orders recorded yet.</div>
                      ) : (
                        <div className="rounded-2xl border border-white/5 overflow-hidden">
                          <Table>
                            <TableHeader className="bg-white/5">
                              <TableRow className="border-white/5 hover:bg-transparent">
                                <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Player</TableHead>
                                <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Item</TableHead>
                                <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Price</TableHead>
                                <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest">Date</TableHead>
                                <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest text-right">Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {orders?.map((order) => (
                                <TableRow key={order.id} className="border-white/5 hover:bg-white/5">
                                  <TableCell>
                                    <div className="flex items-center gap-3">
                                      <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                        <UserIcon className="size-4" />
                                      </div>
                                      <span className="font-black text-xs">{order.username}</span>
                                    </div>
                                  </TableCell>
                                  <TableCell className="font-bold text-xs">{order.itemName}</TableCell>
                                  <TableCell className="font-black text-primary text-xs">{order.price}</TableCell>
                                  <TableCell className="text-[10px] text-white/40 uppercase font-bold">
                                    <div className="flex items-center gap-2">
                                      <Clock className="size-3" />
                                      {new Date(order.createdAt).toLocaleDateString()}
                                    </div>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-400/20">
                                      {order.status || 'Success'}
                                    </span>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="coupons">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="font-black uppercase tracking-tighter">Promotional Codes</CardTitle>
                      <Button onClick={handleAddCoupon} size="sm" className="bg-primary text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">
                        <Plus className="size-4 mr-2" /> Create Code
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                      {coupons?.map((c) => (
                        <AdminItemRow 
                          key={c.id} 
                          item={c} 
                          collectionName="coupons" 
                          fields={[
                            { name: 'code', type: 'text', label: 'Code' },
                            { name: 'discountPercent', type: 'number', label: '% OFF' },
                            { name: 'isActive', type: 'boolean', label: 'Live' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="votes">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="font-black uppercase tracking-tighter">Voter Destinations</CardTitle>
                      <Button onClick={handleAddVoteLink} size="sm" className="bg-primary text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">
                        <Plus className="size-4 mr-2" /> Add Link
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                      {votes?.map((v) => (
                        <AdminItemRow 
                          key={v.id} 
                          item={v} 
                          collectionName="vote_links" 
                          fields={[
                            { name: 'title', type: 'text', label: 'Site Name' },
                            { name: 'url', type: 'text', label: 'Redirect URL' },
                            { name: 'order', type: 'number', label: 'Order' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="store">
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="flex flex-col md:flex-row items-center justify-between p-8 border-b border-white/5 gap-4">
                      <CardTitle className="font-black uppercase tracking-tighter">Shop Inventory</CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <Button onClick={() => handleAddStoreItem('ranks', 'lifesteal')} size="sm" variant="outline" className="rounded-xl border-white/10 font-bold text-[10px] uppercase">Add Rank</Button>
                        <Button onClick={() => handleAddStoreItem('coins', 'lifesteal')} size="sm" variant="outline" className="rounded-xl border-white/10 font-bold text-[10px] uppercase">Add Coins</Button>
                        <Button onClick={() => handleAddStoreItem('offers', 'lifesteal')} size="sm" variant="outline" className="rounded-xl border-white/10 font-bold text-[10px] uppercase">Add Bundle</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                      {storeItems?.map((item) => (
                        <AdminItemRow 
                          key={item.id} 
                          item={item} 
                          collectionName="store_items" 
                          fields={[
                            { name: 'name', type: 'text', label: 'Item Name' },
                            { name: 'price', type: 'text', label: 'Price' },
                            { name: 'category', type: 'text', label: 'Mode' },
                            { name: 'type', type: 'text', label: 'Type' },
                            { name: 'features', type: 'text', label: 'Features (Comma Separated)' },
                            { name: 'order', type: 'number', label: 'Priority' }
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
  const [data, setData] = useState({
    ...item,
    features: Array.isArray(item.features) ? item.features.join(', ') : item.features || ''
  });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!isEditing) {
      setData({
        ...item,
        features: Array.isArray(item.features) ? item.features.join(', ') : item.features || ''
      });
    }
  }, [item, isEditing]);

  const handleSave = () => {
    const finalData = { ...data };
    if (collectionName === 'store_items' && typeof finalData.features === 'string') {
      finalData.features = finalData.features.split(',').map((f: string) => f.trim()).filter(Boolean);
    }
    setDocumentNonBlocking(doc(firestore, collectionName, item.id), finalData, { merge: true });
    setIsEditing(false);
    toast({ title: "Changes saved!" });
  };

  const handleDelete = () => {
    if (confirm('Permanently remove this entry?')) {
      deleteDocumentNonBlocking(doc(firestore, collectionName, item.id));
      toast({ variant: "destructive", title: "Deleted successfully" });
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      if (result.success) {
        setData({ ...data, [fieldName]: result.data.url });
        toast({ title: "Image uploaded successfully!" });
      } else {
        throw new Error(result.error?.message || "Upload failed");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Upload Failed", description: error.message });
    } finally {
      setIsUploading(false);
    }
  };

  const getPreview = () => {
    if (collectionName === 'staff_members') {
      if (data.skinSource === 'custom' && data.avatarUrl && data.avatarUrl.trim().length > 5) {
        return data.avatarUrl.trim();
      }
      const ign = (data.name || 'Steve').trim();
      const type = data.viewType || 'head';
      return `https://mc-heads.net/${type}/${ign}/400`;
    }
    if (collectionName === 'posts') {
      return data.imageUrl || "https://picsum.photos/seed/news/200/200";
    }
    return null;
  };

  const isBustOrFull = collectionName === 'staff_members' && (data.viewType === 'body' || data.viewType === 'player');

  return (
    <motion.div 
      layout
      className="flex flex-wrap items-end gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group"
    >
      {(collectionName === 'staff_members' || collectionName === 'posts') && (
        <div className={cn(
          "shrink-0 rounded-2xl bg-black/40 border border-white/5 overflow-hidden flex items-center justify-center",
          isBustOrFull ? "w-14 aspect-[3/4]" : "size-20"
        )}>
          <div className="relative w-full h-full">
            <Image 
              src={getPreview() || "https://picsum.photos/seed/placeholder/200/200"} 
              alt="Preview" 
              fill
              className={cn(
                "transition-transform duration-500",
                isBustOrFull 
                  ? "object-cover object-top scale-[4.0] origin-top translate-y-4 group-hover:scale-[4.2]" 
                  : "object-contain p-1.5 group-hover:scale-105"
              )}
              unoptimized
            />
          </div>
        </div>
      )}

      {fields.map((field: any) => (
        <div key={field.name} className="flex-1 min-w-[140px] space-y-2">
          <Label className="text-[9px] uppercase font-black tracking-widest text-white/30">{field.label}</Label>
          {field.type === 'boolean' ? (
            <div className="h-12 flex items-center">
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
              <SelectTrigger className="bg-black/40 border-white/5 text-sm h-12 rounded-xl focus:ring-primary/20">
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10 text-white">
                {field.options.map((opt: any) => (
                  <SelectItem key={opt.value} value={opt.value} className="focus:bg-primary focus:text-black">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : field.type === 'image' ? (
            <div className="relative group/upload">
              <Input 
                type="text"
                value={data[field.name]} 
                onChange={(e) => setData({ ...data, [field.name]: e.target.value })}
                className="bg-black/40 border-white/5 text-sm h-12 rounded-xl focus:ring-primary/20 pr-12"
                disabled={!isEditing}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {isUploading ? (
                  <Loader2 className="size-4 text-primary animate-spin" />
                ) : (
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="size-8 rounded-lg text-white/40 hover:text-primary hover:bg-white/5"
                    disabled={!isEditing}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="size-4" />
                  </Button>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={(e) => handleImageUpload(e, field.name)} 
              />
            </div>
          ) : (
            <Input 
              type={field.type}
              value={data[field.name]} 
              onChange={(e) => setData({ ...data, [field.name]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
              className="bg-black/40 border-white/5 text-sm h-12 rounded-xl focus:ring-primary/20"
              disabled={!isEditing}
            />
          )}
        </div>
      ))}
      <div className="flex gap-2">
        {isEditing ? (
          <Button size="icon" variant="ghost" className="size-12 rounded-xl text-green-400 hover:bg-green-400/10" onClick={handleSave}>
            <Save className="size-5" />
          </Button>
        ) : (
          <Button size="icon" variant="ghost" className="size-12 rounded-xl text-blue-400 hover:bg-blue-400/10" onClick={() => setIsEditing(true)}>
            <Edit className="size-5" />
          </Button>
        )}
        <Button size="icon" variant="ghost" className="size-12 rounded-xl text-red-400 hover:bg-red-400/10" onClick={handleDelete}>
          <Trash2 className="size-5" />
        </Button>
      </div>
    </motion.div>
  );
}