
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
import { useFirestore, useCollection, useUser, useMemoFirebase } from "@/firebase";
import { collection, doc, query, orderBy } from "firebase/firestore";
import { ShieldCheck, Plus, Trash2, Edit, Save, Ticket } from "lucide-react";
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';

const ADMIN_EMAIL = "rg6636016@gmail.com";

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const voteQuery = useMemoFirebase(() => query(collection(firestore, 'vote_links'), orderBy('order', 'asc')), [firestore]);
  const storeQuery = useMemoFirebase(() => query(collection(firestore, 'store_items'), orderBy('order', 'asc')), [firestore]);
  const couponsQuery = useMemoFirebase(() => collection(firestore, 'coupons'), [firestore]);

  const { data: staff } = useCollection(staffQuery);
  const { data: votes } = useCollection(voteQuery);
  const { data: storeItems } = useCollection(storeQuery);
  const { data: coupons } = useCollection(couponsQuery);

  if (isUserLoading) return <div className="min-h-screen bg-black flex items-center justify-center text-primary font-bold uppercase tracking-widest">Verifying Identity...</div>;
  
  if (!user) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-black uppercase mb-6">Restricted Access</h2>
        <Button asChild className="bg-primary text-black font-bold">
          <Link href="/auth/login">Please Log In</Link>
        </Button>
      </div>
    );
  }

  if (user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-black uppercase text-red-500 mb-4">Access Denied</h2>
        <p className="text-white/60 mb-8 max-w-md">You do not have permission to access the management console. This area is reserved for the network owner.</p>
        <Button asChild variant="outline">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    );
  }

  const handleAddStaff = () => {
    const id = doc(collection(firestore, 'staff_members')).id;
    setDocumentNonBlocking(doc(firestore, 'staff_members', id), {
      id,
      name: 'New Staff',
      role: 'Helper',
      avatarUrl: 'https://picsum.photos/seed/new/200/200',
      order: (staff?.length || 0) + 1
    }, { merge: true });
  };

  const handleAddCoupon = () => {
    const id = doc(collection(firestore, 'coupons')).id;
    setDocumentNonBlocking(doc(firestore, 'coupons', id), {
      id,
      code: 'NEWCODE',
      discountPercent: 10,
      isActive: true
    }, { merge: true });
  };

  const handleAddVoteLink = () => {
    const id = doc(collection(firestore, 'vote_links')).id;
    setDocumentNonBlocking(doc(firestore, 'vote_links', id), {
      id,
      title: 'New Vote Site',
      url: 'https://example.com',
      order: (votes?.length || 0) + 1
    }, { merge: true });
  };

  const handleAddStoreItem = (type: 'rank' | 'coins' | 'bundle') => {
    const id = doc(collection(firestore, 'store_items')).id;
    setDocumentNonBlocking(doc(firestore, 'store_items', id), {
      id,
      name: 'New Item',
      price: '0₹',
      category: 'lifesteal',
      type,
      features: [],
      color: 'text-primary',
      order: (storeItems?.length || 0) + 1,
      isPopular: false
    }, { merge: true });
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <ShieldCheck className="size-10 text-primary" />
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline tracking-tighter">
              Admin <span className="text-primary">Dashboard</span>
            </h1>
          </div>

          <Tabs defaultValue="staff" className="w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1 mb-8 overflow-x-auto justify-start">
              <TabsTrigger value="staff">Staff Roles & Skins</TabsTrigger>
              <TabsTrigger value="coupons">Coupon Codes</TabsTrigger>
              <TabsTrigger value="votes">Vote Links</TabsTrigger>
              <TabsTrigger value="store">Store Management</TabsTrigger>
            </TabsList>

            <TabsContent value="staff">
              <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Manage Staff Team</CardTitle>
                  <Button onClick={handleAddStaff} size="sm" className="bg-primary text-black font-bold">
                    <Plus className="size-4 mr-2" /> Add Staff
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {staff?.map((s) => (
                    <AdminItemRow 
                      key={s.id} 
                      item={s} 
                      collectionName="staff_members" 
                      fields={[
                        { name: 'name', type: 'text', label: 'Minecraft Name' },
                        { name: 'role', type: 'text', label: 'Role' },
                        { name: 'avatarUrl', type: 'text', label: 'Skin URL' },
                        { name: 'order', type: 'number', label: 'Display Order' }
                      ]} 
                    />
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="coupons">
              <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Manage Coupons</CardTitle>
                  <Button onClick={handleAddCoupon} size="sm" className="bg-primary text-black font-bold">
                    <Ticket className="size-4 mr-2" /> Create Coupon
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {coupons?.map((c) => (
                    <AdminItemRow 
                      key={c.id} 
                      item={c} 
                      collectionName="coupons" 
                      fields={[
                        { name: 'code', type: 'text', label: 'Coupon Code' },
                        { name: 'discountPercent', type: 'number', label: 'Off %' },
                        { name: 'isActive', type: 'boolean', label: 'Active' }
                      ]} 
                    />
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="votes">
              <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Manage Vote Links</CardTitle>
                  <Button onClick={handleAddVoteLink} size="sm" className="bg-primary text-black font-bold">
                    <Plus className="size-4 mr-2" /> Add Link
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {votes?.map((v) => (
                    <AdminItemRow 
                      key={v.id} 
                      item={v} 
                      collectionName="vote_links" 
                      fields={[
                        { name: 'title', type: 'text', label: 'Site Title' },
                        { name: 'url', type: 'text', label: 'Site URL' },
                        { name: 'order', type: 'number', label: 'Order' }
                      ]} 
                    />
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="store">
              <div className="grid grid-cols-1 gap-8">
                <Card className="bg-white/5 border-white/10 text-white">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Store Items</CardTitle>
                    <div className="flex gap-2">
                      <Button onClick={() => handleAddStoreItem('rank')} size="sm" variant="outline">Add Rank</Button>
                      <Button onClick={() => handleAddStoreItem('coins')} size="sm" variant="outline">Add Coins</Button>
                      <Button onClick={() => handleAddStoreItem('bundle')} size="sm" variant="outline">Add Bundle</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {storeItems?.map((item) => (
                      <AdminItemRow 
                        key={item.id} 
                        item={item} 
                        collectionName="store_items" 
                        fields={[
                          { name: 'name', type: 'text', label: 'Name' },
                          { name: 'price', type: 'text', label: 'Price (e.g. 69₹)' },
                          { name: 'category', type: 'text', label: 'Category' },
                          { name: 'type', type: 'text', label: 'Type' },
                          { name: 'order', type: 'number', label: 'Order' }
                        ]} 
                      />
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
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
  const [data, setData] = useState(item);

  const handleSave = () => {
    setDocumentNonBlocking(doc(firestore, collectionName, item.id), data, { merge: true });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this?')) {
      deleteDocumentNonBlocking(doc(firestore, collectionName, item.id));
    }
  };

  return (
    <div className="flex flex-wrap items-end gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
      {fields.map((field: any) => (
        <div key={field.name} className="flex-1 min-w-[120px] space-y-1">
          <Label className="text-[10px] uppercase font-bold text-white/40">{field.label}</Label>
          {field.type === 'boolean' ? (
            <div className="h-10 flex items-center">
              <Switch 
                checked={data[field.name]} 
                onCheckedChange={(checked) => setData({ ...data, [field.name]: checked })}
                disabled={!isEditing}
              />
            </div>
          ) : (
            <Input 
              type={field.type}
              value={data[field.name]} 
              onChange={(e) => setData({ ...data, [field.name]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
              className="bg-black/40 border-white/10 text-xs h-10"
              disabled={!isEditing}
            />
          )}
        </div>
      ))}
      <div className="flex gap-2">
        {isEditing ? (
          <Button size="icon" variant="ghost" className="text-green-400" onClick={handleSave}>
            <Save className="size-4" />
          </Button>
        ) : (
          <Button size="icon" variant="ghost" className="text-blue-400" onClick={() => setIsEditing(true)}>
            <Edit className="size-4" />
          </Button>
        )}
        <Button size="icon" variant="ghost" className="text-red-400" onClick={handleDelete}>
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
}
