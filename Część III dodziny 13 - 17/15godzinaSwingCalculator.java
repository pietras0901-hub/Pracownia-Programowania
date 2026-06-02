/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package com.mycompany.firstproject;

import javax.swing.*;
/**
 *
 * @author janko
 */
public class SwingCalculator {

    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        int intSum; //przechowuje sumę
        
        //obliczanie sumy
        intSum = 14 + 35;
        
        // wyświetlanie sumy użytkownikowi
        JOptionPane.showMessageDialog(null,"Suma wynosi " + intSum);
        
        System.exit(0); //zatrzymanie programu
    }
    
}
