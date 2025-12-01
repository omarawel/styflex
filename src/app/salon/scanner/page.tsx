
'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, User, Gem, CheckCircle, XCircle } from 'lucide-react';
import { doc, getDoc, runTransaction } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { AuthUser, useAuth } from '@/context/auth-context';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ScannerPage() {
  const scannerRegionRef = useRef<HTMLDivElement>(null);
  const qrcodeScannerRef = useRef<Html5Qrcode | null>(null);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scannedUser, setScannedUser] = useState<AuthUser | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user: salonUser } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!scannerRegionRef.current || qrcodeScannerRef.current) return;

    const qrCodeScanner = new Html5Qrcode(scannerRegionRef.current.id);
    qrcodeScannerRef.current = qrCodeScanner;

    const startScanner = async () => {
      try {
        await qrCodeScanner.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText, decodedResult) => {
            setScanResult(decodedText);
            if (qrCodeScanner.getState() === Html5QrcodeScannerState.SCANNING) {
              qrCodeScanner.pause();
            }
          },
          (errorMessage) => {
            // handle scan failure, usually better to ignore and keep scanning.
          }
        );
      } catch (err) {
        setError('Kamera konnte nicht gestartet werden. Bitte überprüfen Sie die Berechtigungen.');
        console.error('Unable to start scanning.', err);
      }
    };

    startScanner();

    return () => {
      if (qrcodeScannerRef.current && qrcodeScannerRef.current.isScanning) {
        qrcodeScannerRef.current.stop().catch(err => console.error("Failed to stop scanner", err));
      }
    };
  }, []);

  useEffect(() => {
    if (scanResult) {
      fetchUserData(scanResult);
    }
  }, [scanResult]);

  const fetchUserData = async (userId: string) => {
    setIsLoadingUser(true);
    setError(null);
    try {
      const userDocRef = doc(db, 'users', userId);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        setScannedUser({ ...userDoc.data(), uid: userDoc.id } as AuthUser);
      } else {
        setError('Kundenprofil nicht gefunden.');
        setScannedUser(null);
      }
    } catch (err) {
      setError('Fehler beim Abrufen der Kundendaten.');
      console.error(err);
    } finally {
      setIsLoadingUser(false);
    }
  };

  const handleRedeemService = async () => {
    if (!scannedUser || !scannedUser.uid || !scannedUser.subscription || scannedUser.subscription.remainingServices <= 0) {
        toast({ title: 'Fehler', description: 'Keine Leistungen zum Einlösen verfügbar.', variant: 'destructive' });
        return;
    }

    setIsLoadingUser(true);
    const userDocRef = doc(db, 'users', scannedUser.uid);

    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userDocRef);
            if (!userDoc.exists()) {
                throw "Benutzerdokument nicht gefunden!";
            }
            const currentSub = userDoc.data().subscription;
            if (!currentSub || currentSub.remainingServices <= 0) {
                 throw "Keine Leistungen mehr verfügbar.";
            }

            const newRemaining = currentSub.remainingServices - 1;
            transaction.update(userDocRef, { "subscription.remainingServices": newRemaining });
        });
        
        toast({ title: 'Erfolgreich eingelöst!', description: `Eine Leistung wurde für ${scannedUser.name || scannedUser.email} eingelöst.`});
        // Refetch user data to show updated state
        await fetchUserData(scannedUser.uid);

    } catch (err: any) {
        setError(err.toString());
        toast({ title: 'Einlösen fehlgeschlagen', description: err.message || 'Die Leistung konnte nicht eingelöst werden.', variant: 'destructive' });
    } finally {
        setIsLoadingUser(false);
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setScannedUser(null);
    setError(null);
    if (qrcodeScannerRef.current && qrcodeScannerRef.current.getState() !== Html5QrcodeScannerState.SCANNING) {
      qrcodeScannerRef.current.resume();
    }
  };
  
   if (!salonUser || salonUser.role !== 'salon') {
    return (
      <div className="p-4 md:p-8">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Zugriff verweigert</AlertTitle>
          <AlertDescription>
            Diese Seite ist nur für eingeloggte Salon-Partner zugänglich.
            <Button asChild className="mt-4">
              <Link href="/auth">Zum Login</Link>
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Kunden-QR-Code scannen</CardTitle>
          <CardDescription>Richten Sie die Kamera auf den QR-Code auf dem digitalen Ausweis des Kunden.</CardDescription>
        </CardHeader>
        <CardContent>
          {!scanResult ? (
            <>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Fehler</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div id="scanner-region" ref={scannerRegionRef} className="w-full aspect-square border-2 border-dashed rounded-lg" />
            </>
          ) : (
            <div>
              {isLoadingUser ? (
                 <div className="space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
              ) : error ? (
                 <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Fehler</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
              ) : scannedUser ? (
                <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                         <User className="w-12 h-12 text-primary" />
                         <div>
                            <CardTitle className="text-2xl">{scannedUser.name || 'Unbekannter Kunde'}</CardTitle>
                            <CardDescription>{scannedUser.email}</CardDescription>
                         </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-secondary rounded-md">
                            <span className="font-medium">Aktueller Plan:</span>
                            <Badge variant="secondary" className="capitalize text-base gap-2">
                                <Gem className="h-4 w-4" />
                                {scannedUser.subscription?.plan || 'Kein Abo'}
                            </Badge>
                        </div>
                         <div className="flex justify-between items-center p-3 bg-secondary rounded-md">
                            <span className="font-medium">Verbleibende Basisleistungen:</span>
                            <span className="text-xl font-bold text-primary">{scannedUser.subscription?.remainingServices ?? 0}</span>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        {scannedUser.subscription && scannedUser.subscription.remainingServices > 0 ? (
                             <Button className="w-full" onClick={handleRedeemService} disabled={isLoadingUser}>
                                <CheckCircle className="mr-2" /> 1 Basisleistung einlösen
                            </Button>
                        ) : (
                             <Button className="w-full" disabled>
                                <XCircle className="mr-2" /> Keine Leistungen verfügbar
                            </Button>
                        )}
                    </CardFooter>
                </Card>
              ) : null}
            </div>
          )}
        </CardContent>
        <CardFooter>
            {scanResult && (
                <Button variant="outline" className="w-full" onClick={resetScanner}>
                    Erneut scannen
                </Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
