
'use client';

import { useState } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useFirebase, useCollection, useDoc, useMemoFirebase, useFirestore } from "@/firebase";
import { collection, doc, query, orderBy } from "firebase/firestore";
import { ShieldCheck, Plus, Trash2, Edit, Save, Ticket, Users, Store, ExternalLink, Newspaper, ShoppingCart, Smartphone, Monitor, Loader2, BadgeInfo } from "lucide-react";
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import Image from 'next/image';
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "rg6636016@gmail.com";

export default function AdminPage() {
  const { user, firestore, isUserLoading } = useFirebase();
  const { toast } = useToast();

  const adminRoleRef = useMemoFirebase(() => {
    if (isUserLoading || !user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore, isUserLoading]);
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleRef);
  const hasAccess = user?.email === ADMIN_EMAIL || (!!adminRole && !isAdminRoleLoading);

  const staffQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return query(collection(firestore, 'staff_members'), orderBy('order', 'asc'));
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const voteQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return query(collection(firestore, 'vote_links'), orderBy('order', 'asc'));
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const storeQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return query(collection(firestore, 'store_items'), orderBy('order', 'asc'));
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const postsQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return query(collection(firestore, 'posts'), orderBy('createdAt', 'desc'));
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const couponsQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return collection(firestore, 'coupons');
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const ordersQuery = useMemoFirebase(() => {
    if (isUserLoading || isAdminRoleLoading || !user || !hasAccess || !firestore) return null;
    return query(collection(firestore, 'orders'), orderBy('createdAt', 'desc'));
  }, [firestore, user, hasAccess, isUserLoading, isAdminRoleLoading]);

  const { data: staff, isLoading: isStaffLoading } = useCollection(staffQuery);
  const { data: votes, isLoading: isVotesLoading } = useCollection(voteQuery);
  const { data: storeItems, isLoading: isStoreLoading } = useCollection(storeQuery);
  const { data: posts, isLoading: isPostsLoading } = useCollection(postsQuery);
  const { data: coupons, isLoading: isCouponsLoading } = useCollection(couponsQuery);
  const { data: orders, isLoading: isOrdersLoading } = useCollection(ordersQuery);

  if (isUserLoading || isAdminRoleLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <Loader2 className="size-10 text-primary animate-spin mb-4" />
        <span className="text-primary font-black uppercase tracking-[0.5em] animate-pulse">Checking clearance...</span>
      </div>
    );
  }
  
  if (!user || !hasAccess) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-10 md:p-16 rounded-[3rem] max-w-lg border-red-500/20"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase text-red-500 mb-6 tracking-tighter">Access Denied</h2>
          <p className="text-white/40 mb-10 font-bold uppercase tracking-widest text-xs leading-loose">Unauthorized identity detected. Access to management console is restricted.</p>
          <Button asChild variant="outline" className="rounded-2xl px-10 h-14 border-white/10 hover:bg-white/5 transition-colors font-black uppercase tracking-widest text-xs">
            <Link href="/">Return to Base</Link>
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
    toast({ title: "Staff entry initialized." });
  };

  const handleAddPost = () => {
    const id = doc(collection(firestore, 'posts')).id;
    setDocumentNonBlocking(doc(firestore, 'posts', id), {
      id,
      title: 'New Broadcast',
      content: 'Transmission content...',
      imageUrl: '',
      authorId: user.uid,
      createdAt: new Date().toISOString(),
      isPublished: false
    }, { merge: true });
    toast({ title: "Draft broadcast created." });
  };

  const handleAddCoupon = () => {
    const id = doc(collection(firestore, 'coupons')).id;
    setDocumentNonBlocking(doc(firestore, 'coupons', id), {
      id,
      code: 'NEWCODE',
      discountPercent: 10,
      isActive: true
    }, { merge: true });
    toast({ title: "Coupon code generated." });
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
    toast({ title: `Item added to ${category} inventory.` });
  };

  const handleAddVoteLink = () => {
    const id = doc(collection(firestore, 'vote_links')).id;
    setDocumentNonBlocking(doc(firestore, 'vote_links', id), {
      id,
      title: 'New Site',
      url: 'https://',
      order: (votes?.length || 0) + 1
    }, { merge: true });
    toast({ title: "Vote portal added." });
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-28 md:pt-40 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16"
          >
            <div className="flex items-center gap-6">
              <div className="size-16 md:size-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-2xl border border-primary/20">
                <ShieldCheck className="size-8 md:size-10" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase font-headline tracking-tighter">
                  System <span className="text-primary italic">Admin</span>
                </h1>
                <p className="text-white/20 font-black uppercase tracking-[0.4em] text-[10px] mt-2">Network Control Protocol</p>
              </div>
            </div>
          </motion.div>

          <Tabs defaultValue="staff" className="grid w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1 mb-12 h-16 rounded-[1.5rem] overflow-x-auto justify-start no-scrollbar w-full shadow-2xl">
              <TabsTrigger value="staff" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <Users className="size-4" /> Staff
              </TabsTrigger>
              <TabsTrigger value="news" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <Newspaper className="size-4" /> News
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <ShoppingCart className="size-4" /> Orders
              </TabsTrigger>
              <TabsTrigger value="coupons" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <Ticket className="size-4" /> Coupons
              </TabsTrigger>
              <TabsTrigger value="votes" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <ExternalLink className="size-4" /> Votes
              </TabsTrigger>
              <TabsTrigger value="store" className="rounded-xl font-black uppercase tracking-widest text-[10px] md:text-xs px-8 h-full data-[state=active]:bg-primary data-[state=active]:text-black gap-3 shrink-0 transition-all">
                <Store className="size-4" /> Store
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent key="staff-tab" value="staff" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Team Roster</CardTitle>
                      <Button onClick={handleAddStaff} size="icon" className="bg-primary text-black rounded-xl hover:scale-110 transition-transform">
                        <Plus className="size-5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      {isStaffLoading ? <div className="py-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> : staff?.map((s) => (
                        <AdminItemRow 
                          key={`staff-${s.id}`} 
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
                                { label: 'Head', value: 'head' },
                                { label: 'Bust', value: 'body' },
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

              <TabsContent key="news-tab" value="news" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Broadcast History</CardTitle>
                      <Button onClick={handleAddPost} size="icon" className="bg-primary text-black rounded-xl hover:scale-110 transition-transform">
                        <Plus className="size-5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      {isPostsLoading ? <div className="py-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> : posts?.map((p) => (
                        <AdminItemRow 
                          key={`post-${p.id}`} 
                          item={p} 
                          collectionName="posts" 
                          fields={[
                            { name: 'title', type: 'text', label: 'Title' },
                            { name: 'imageUrl', type: 'text', label: 'Banner URL' },
                            { name: 'content', type: 'textarea', label: 'Transmission Content' },
                            { name: 'isPublished', type: 'boolean', label: 'Public' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent key="orders-tab" value="orders" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="p-8 border-b border-white/5">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Transaction Logs</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader className="bg-zinc-950 border-b border-white/5">
                            <TableRow className="border-none hover:bg-transparent">
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest px-8 h-14">Identity</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest h-14">Platform</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest h-14">Resource</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest h-14">Sector</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest h-14">Value</TableHead>
                              <TableHead className="text-primary font-black uppercase text-[10px] tracking-widest h-14">Timestamp</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {isOrdersLoading ? <TableRow><TableCell colSpan={6} className="text-center py-12"><Loader2 className="animate-spin text-primary mx-auto" /></TableCell></TableRow> : orders?.map((order) => (
                              <TableRow key={`order-${order.id}`} className="border-white/5 hover:bg-white/5 transition-colors">
                                <TableCell className="px-8 py-5">
                                  <div className="flex items-center gap-3">
                                    <div className="size-8 rounded-lg bg-white/5 overflow-hidden relative border border-white/10 shrink-0">
                                      <Image src={`https://mc-heads.net/avatar/${order.username}/40`} alt="P" fill unoptimized />
                                    </div>
                                    <span className="font-black text-xs text-white">{order.username}</span>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    {order.platform === 'java' ? (
                                      <Monitor className="size-3 text-cyan-400" />
                                    ) : (
                                      <Smartphone className="size-3 text-green-400" />
                                    )}
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">
                                      {order.platform || 'N/A'}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell className="font-bold text-xs text-white/60">{order.itemName}</TableCell>
                                <TableCell>
                                  <span className="text-[9px] font-black uppercase tracking-widest text-primary/60 bg-primary/5 px-2 py-1 rounded-md border border-primary/10">
                                    {order.category || 'Global'}
                                  </span>
                                </TableCell>
                                <TableCell className="font-black text-primary text-xs">{order.price}</TableCell>
                                <TableCell className="text-[10px] text-white/30 uppercase font-black">
                                  {new Date(order.createdAt).toLocaleString()}
                                </TableCell>
                              </TableRow>
                            ))}
                            {orders?.length === 0 && !isOrdersLoading && (
                              <TableRow>
                                <TableCell colSpan={6} className="text-center py-24 text-white/20 font-black uppercase tracking-widest text-xs">
                                  No transaction history found.
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent key="coupons-tab" value="coupons" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Promo Codes</CardTitle>
                      <Button onClick={handleAddCoupon} size="icon" className="bg-primary text-black rounded-xl hover:scale-110 transition-transform">
                        <Plus className="size-5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      {isCouponsLoading ? <div className="py-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> : coupons?.map((c) => (
                        <AdminItemRow 
                          key={`coupon-${c.id}`} 
                          item={c} 
                          collectionName="coupons" 
                          fields={[
                            { name: 'code', type: 'text', label: 'Code' },
                            { name: 'discountPercent', type: 'number', label: 'Percent' },
                            { name: 'isActive', type: 'boolean', label: 'Active' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent key="votes-tab" value="votes" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="flex flex-row items-center justify-between p-8 border-b border-white/5">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Vote Matrix</CardTitle>
                      <Button onClick={handleAddVoteLink} size="icon" className="bg-primary text-black rounded-xl hover:scale-110 transition-transform">
                        <Plus className="size-5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      {isVotesLoading ? <div className="py-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> : votes?.map((v) => (
                        <AdminItemRow 
                          key={`vote-${v.id}`} 
                          item={v} 
                          collectionName="vote_links" 
                          fields={[
                            { name: 'title', type: 'text', label: 'Site Name' },
                            { name: 'url', type: 'text', label: 'Endpoint' },
                            { name: 'order', type: 'number', label: 'Sequence' }
                          ]} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent key="store-tab" value="store" className="mt-0 outline-none">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                  <Card className="bg-white/5 border-white/10 text-white rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <CardHeader className="flex flex-col md:flex-row items-center justify-between p-8 border-b border-white/5 gap-6">
                      <CardTitle className="text-2xl font-black uppercase tracking-tighter">Commerce Engine</CardTitle>
                      <div className="flex flex-wrap justify-center gap-3">
                        <Button onClick={() => handleAddStoreItem('ranks')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[10px] uppercase font-black tracking-widest px-5 h-10 hover:bg-white/5 transition-colors">Add Rank</Button>
                        <Button onClick={() => handleAddStoreItem('ranks', 'survival')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[10px] uppercase font-black tracking-widest px-5 h-10 hover:bg-white/5 transition-colors">Add Survival Rank</Button>
                        <Button onClick={() => handleAddStoreItem('coins')} size="sm" variant="outline" className="rounded-xl border-white/10 text-[10px] uppercase font-black tracking-widest px-5 h-10 hover:bg-white/5 transition-colors">Add Coins</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      {isStoreLoading ? <div className="py-12 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> : storeItems?.map((item) => (
                        <AdminItemRow 
                          key={`store-${item.id}`} 
                          item={item} 
                          collectionName="store_items" 
                          fields={[
                            { name: 'name', type: 'text', label: 'Asset' },
                            { name: 'price', type: 'text', label: 'Value' },
                            { name: 'category', type: 'text', label: 'Sector' },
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
  const [data, setData] = useState({ ...item });
  const { toast } = useToast();

  const handleSave = () => {
    setDocumentNonBlocking(doc(firestore, collectionName, item.id), data, { merge: true });
    setIsEditing(false);
    toast({ title: "Configuration synced." });
  };

  const handleDelete = () => {
    if (confirm('Authorize deletion of this record?')) {
      deleteDocumentNonBlocking(doc(firestore, collectionName, item.id));
      toast({ variant: "destructive", title: "Record purged." });
    }
  };

  const getPreview = () => {
    if (collectionName === 'staff_members') {
      const ign = (data.name || 'Steve').trim();
      const type = data.viewType || 'head';
      return `https://mc-heads.net/${type}/${ign}/200`;
    }
    if (collectionName === 'posts') {
      return data.imageUrl || 'https://picsum.photos/seed/p/400/225';
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all shadow-xl group">
      <div className="flex flex-col sm:flex-row sm:items-end gap-6">
        {(collectionName === 'staff_members' || (collectionName === 'posts' && data.imageUrl)) && (
          <div className={cn(
            "rounded-2xl bg-black/40 border border-white/5 overflow-hidden flex items-center justify-center shrink-0 mx-auto sm:mx-0 shadow-inner relative",
            collectionName === 'posts' ? "w-full sm:w-40 aspect-video" : "size-16"
          )}>
            <Image 
              src={getPreview() || "https://picsum.photos/seed/p/100/100"} 
              alt="P" 
              fill
              className={cn(
                "object-cover",
                collectionName === 'staff_members' && (data.viewType === 'body' || data.viewType === 'player') ? "object-top scale-[4.0] origin-top translate-y-4" : "object-contain p-2"
              )}
              unoptimized
            />
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1">
          {fields.map((field: any) => (
            <div key={field.name} className={cn("space-y-2", field.type === 'textarea' ? "col-span-2 md:col-span-4" : "")}>
              <Label className="text-[9px] uppercase font-black text-white/30 tracking-[0.2em]">{field.label}</Label>
              {field.type === 'boolean' ? (
                <div className="h-12 flex items-center">
                  <span className="sr-only">{field.label}</span>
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
                  <SelectTrigger className="bg-black/60 border-white/10 h-12 text-xs rounded-xl font-bold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10 text-white rounded-xl">
                    {field.options.map((opt: any) => (
                      <SelectItem key={opt.value} value={opt.value} className="font-bold uppercase tracking-widest text-[10px]">{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === 'textarea' ? (
                <Textarea 
                  value={data[field.name]} 
                  onChange={(e) => setData({ ...data, [field.name]: e.target.value })}
                  className="bg-black/60 border-white/10 min-h-[120px] text-xs rounded-xl font-bold focus:border-primary/50 transition-colors py-4"
                  disabled={!isEditing}
                />
              ) : (
                <Input 
                  type={field.type}
                  value={data[field.name]} 
                  onChange={(e) => setData({ ...data, [field.name]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
                  className="bg-black/60 border-white/10 h-12 text-xs rounded-xl font-bold focus:border-primary/50 transition-colors"
                  disabled={!isEditing}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center sm:justify-end sm:self-end">
          {isEditing ? (
            <Button size="icon" variant="ghost" className="size-12 text-green-400 hover:bg-green-400/10 rounded-xl" onClick={handleSave}>
              <Save className="size-5" />
            </Button>
          ) : (
            <Button size="icon" variant="ghost" className="size-12 text-blue-400 hover:bg-blue-400/10 rounded-xl" onClick={() => setIsEditing(true)}>
              <Edit className="size-5" />
            </Button>
          )}
          <Button size="icon" variant="ghost" className="size-12 text-red-400 hover:bg-red-400/10 rounded-xl" onClick={handleDelete}>
            <Trash2 className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
