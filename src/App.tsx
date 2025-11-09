import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { SlidersHorizontal, ArrowsOut, ArrowsIn, ArrowCounterClockwise, Monitor, DeviceMobile } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

type AspectRatio = '16:9' | '4:3' | '21:9' | 'full'

function App() {
  const [aspectRatio, setAspectRatio] = useKV<AspectRatio>('aspect-ratio', '16:9')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const mapUrl = 'https://cplus.maps.arcgis.com/apps/instant/3dviewer/index.html?appid=24440d3c6e394668a7ff38538b0f8591'

  const aspectRatioValues: Record<AspectRatio, string> = {
    '16:9': '56.25%',
    '4:3': '75%',
    '21:9': '42.86%',
    'full': '100vh'
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen()
      }
      if (e.key === 'Escape' && isFullscreen) {
        exitFullscreen()
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('keydown', handleKeyPress)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('keydown', handleKeyPress)
    }
  }, [isFullscreen])

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (err) {
      console.error('Error toggling fullscreen:', err)
    }
  }

  const exitFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      }
    } catch (err) {
      console.error('Error exiting fullscreen:', err)
    }
  }

  const handleIframeLoad = () => {
    setIsLoading(false)
    setHasError(false)
  }

  const handleIframeError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  const reloadIframe = () => {
    setIsLoading(true)
    setHasError(false)
    const iframe = document.querySelector('iframe')
    if (iframe) {
      iframe.src = iframe.src
    }
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <header className="bg-primary text-primary-foreground px-6 py-4 shadow-lg">
          <h1 className="text-3xl font-bold tracking-tight">ArcGIS 3D Viewer</h1>
          <p className="text-sm opacity-90 mt-1">Professional Geospatial Visualization</p>
        </header>

        <main className="flex-1 relative">
          <div 
            className="w-full mx-auto"
            style={{
              paddingBottom: aspectRatio === 'full' ? '0' : (aspectRatio ? aspectRatioValues[aspectRatio] : aspectRatioValues['16:9']),
              height: aspectRatio === 'full' ? 'calc(100vh - 88px)' : 'auto',
              position: 'relative'
            }}
          >
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 iframe-loading rounded-lg"
                />
              )}
            </AnimatePresence>

            {hasError ? (
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="text-center p-8">
                  <h2 className="text-xl font-semibold text-foreground mb-2">Error Loading Map</h2>
                  <p className="text-muted-foreground mb-4">Unable to load the ArcGIS 3D viewer</p>
                  <Button onClick={reloadIframe} className="gap-2">
                    <ArrowCounterClockwise size={18} />
                    Reload Map
                  </Button>
                </div>
              </div>
            ) : (
              <motion.iframe
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoading ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                src={mapUrl}
                className="absolute top-0 left-0 w-full h-full border-none rounded-lg shadow-md"
                title="ArcGIS 3D Viewer"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
                allow="geolocation"
              />
            )}
          </div>

          <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50 font-thin text-sm">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all"
                  onClick={toggleFullscreen}
                >
                  {isFullscreen ? <ArrowsIn size={24} /> : <ArrowsOut size={24} />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{isFullscreen ? 'Exit' : 'Enter'} Fullscreen (F)</p>
              </TooltipContent>
            </Tooltip>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  variant="default"
                  className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <SlidersHorizontal size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[350px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-semibold">Display Settings</SheetTitle>
                </SheetHeader>

                <div className="mt-8 space-y-6">
                  <div>
                    <Label className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-4 block">
                      Aspect Ratio
                    </Label>
                    <RadioGroup
                      value={aspectRatio}
                      onValueChange={(value) => setAspectRatio(value as AspectRatio)}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <RadioGroupItem value="16:9" id="16:9" />
                        <Label htmlFor="16:9" className="flex-1 cursor-pointer font-medium">
                          <div className="flex items-center gap-2">
                            <Monitor size={20} className="text-muted-foreground" />
                            <span>16:9 Widescreen</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Standard display format</p>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <RadioGroupItem value="4:3" id="4:3" />
                        <Label htmlFor="4:3" className="flex-1 cursor-pointer font-medium">
                          <div className="flex items-center gap-2">
                            <Monitor size={20} className="text-muted-foreground" />
                            <span>4:3 Classic</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Traditional aspect ratio</p>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <RadioGroupItem value="21:9" id="21:9" />
                        <Label htmlFor="21:9" className="flex-1 cursor-pointer font-medium">
                          <div className="flex items-center gap-2">
                            <Monitor size={20} className="text-muted-foreground" />
                            <span>21:9 Ultrawide</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Cinematic widescreen</p>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <RadioGroupItem value="full" id="full" />
                        <Label htmlFor="full" className="flex-1 cursor-pointer font-medium">
                          <div className="flex items-center gap-2">
                            <DeviceMobile size={20} className="text-muted-foreground" />
                            <span>Full Height</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Maximum vertical space</p>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-4 block">
                      Quick Actions
                    </Label>
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-3"
                        onClick={() => {
                          toggleFullscreen()
                          setIsOpen(false)
                        }}
                      >
                        {isFullscreen ? <ArrowsIn size={20} /> : <ArrowsOut size={20} />}
                        {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                      </Button>

                      <Button
                        variant="outline"
                        className="w-full justify-start gap-3"
                        onClick={reloadIframe}
                      >
                        <ArrowCounterClockwise size={20} />
                        Reload Map
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="text-xs text-muted-foreground space-y-1">
                    <p><strong>Keyboard Shortcuts:</strong></p>
                    <p>• Press <kbd className="px-1.5 py-0.5 bg-muted rounded">F</kbd> for fullscreen</p>
                    <p>• Press <kbd className="px-1.5 py-0.5 bg-muted rounded">ESC</kbd> to exit</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

export default App