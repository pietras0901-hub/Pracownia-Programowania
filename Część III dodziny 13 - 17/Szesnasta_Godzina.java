package com.mycompany.firstproject;

import javax.swing.*;
import java.awt.*;

public class Szesnasta_Godzina extends JFrame {

    public Szesnasta_Godzina() {
        setTitle("Szesnasta Godzina");
        setSize(320, 240);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null); // wyśrodkowanie okna
    }

    @Override
    public void paint(Graphics g) {
        super.paint(g);
        g.setColor(Color.RED);
        g.drawString("Potrzebie!", 75, 100);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            new Szesnasta_Godzina().setVisible(true);
        });
    }
}
