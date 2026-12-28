// Draws pictures/share.jpg, which chats show with a link to the homepage, and pictures/mark.png for the iPhone's Home Screen.
// On a Mac, in the folder of the homepage:  swift tools/share.swift
import AppKit

let ink = NSColor(srgbRed: 0.047, green: 0.10, blue: 0.17, alpha: 1)
func color(_ hex: Int) -> NSColor { NSColor(srgbRed: Double(hex >> 16) / 255, green: Double(hex >> 8 & 255) / 255, blue: Double(hex & 255) / 255, alpha: 1) }
func draw(_ wide: Int, _ tall: Int, _ paint: () -> Void) -> NSBitmapImageRep {
    let page = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: wide, pixelsHigh: tall, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: page); NSGraphicsContext.current!.imageInterpolation = .high
    paint(); NSGraphicsContext.restoreGraphicsState(); return page
}
func image(_ path: String) -> NSImage { guard let one = NSImage(contentsOfFile: path) else { fatalError("missing: \(path)") }; return one }

let share = draw(1200, 630) {
    color(0x2FB4FF).setFill(); NSRect(x: 0, y: 0, width: 1200, height: 630).fill()
    let middle = NSPoint(x: 600, y: 250)
    color(0x54C3FF).setFill()
    for i in 0..<18 {
        let ray = NSBezierPath(); ray.move(to: middle)
        for step in [0.0, 10.0] { let angle = (Double(i) * 20 + step - 5) * .pi / 180; ray.line(to: NSPoint(x: middle.x + cos(angle) * 1500, y: middle.y + sin(angle) * 1500)) }
        ray.close(); ray.fill()
    }
    let words = NSAttributedString(string: "Small games for phone, web and PC", attributes: [.font: NSFont(name: "DINAlternate-Bold", size: 62) ?? .boldSystemFont(ofSize: 58), .foregroundColor: ink])
    words.draw(at: NSPoint(x: 600 - words.size().width / 2, y: 528))
    let wide = 1090.0, tall = wide * 916 / 2000, left = (1200 - wide) / 2, top = 476.0
    image("pictures/hero-wide.png").draw(in: NSRect(x: left, y: top - tall, width: wide, height: tall))
    // The same places as in style.css
    for (path, x, turn) in [("flexoff/icon.png", 0.036 + 0.085, 9.0), ("skytail/icon.png", 1 - 0.036 - 0.085, -9.0)] {
        let side = wide * 0.17, at = NSPoint(x: left + wide * x, y: top + tall * 0.056 - side / 2)
        NSGraphicsContext.saveGraphicsState()
        let turned = NSAffineTransform(); turned.translateX(by: at.x, yBy: at.y); turned.rotate(byDegrees: turn); turned.concat()
        let plate = NSRect(x: -side / 2, y: -side / 2, width: side, height: side), edge = NSBezierPath(roundedRect: plate, xRadius: side * 0.23, yRadius: side * 0.23)
        NSColor(srgbRed: 0.09, green: 0.09, blue: 0.17, alpha: 0.2).setFill(); let shadow = edge.copy() as! NSBezierPath; shadow.transform(using: AffineTransform(translationByX: 4, byY: -8)); shadow.fill()
        NSColor.white.setFill(); edge.fill()
        let inner = plate.insetBy(dx: 5, dy: 5); NSBezierPath(roundedRect: inner, xRadius: side * 0.205, yRadius: side * 0.205).addClip()
        image(path).draw(in: inner)
        NSGraphicsContext.restoreGraphicsState()
    }
}
try! share.representation(using: .jpeg, properties: [.compressionFactor: 0.86])!.write(to: URL(fileURLWithPath: "pictures/share.jpg"))
let mark = draw(180, 180) { color(0x17181C).setFill(); NSRect(x: 0, y: 0, width: 180, height: 180).fill(); image("pictures/mark.svg").draw(in: NSRect(x: 0, y: 0, width: 180, height: 180)) }
try! mark.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "pictures/mark.png"))
