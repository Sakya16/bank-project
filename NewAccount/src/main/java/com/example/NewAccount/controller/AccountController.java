package com.example.NewAccount.controller;
import com.example.NewAccount.entity.Account;
import com.example.NewAccount.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/accounts")
@CrossOrigin(origins = "http://localhost:5173")
public class AccountController {

    @Autowired
    private final AccountRepository accountRepository;

    public AccountController(AccountRepository  accountRepository){
        this.accountRepository = accountRepository;
    }

    @PostMapping
    public ResponseEntity<Account> createAccount(@RequestBody Account account) {
        Account saved = accountRepository.save(account);
        return ResponseEntity.ok(saved);
    }
    @GetMapping
    public List<Account> getAllAccounts() {
        return accountRepository.findAll();
    }

    @GetMapping("/id/{id}")
    public ResponseEntity<?> getAccountById(@PathVariable Long id) {
        Optional<Account> account = accountRepository.findById(id);

        if (account.isPresent()) {
            return ResponseEntity.ok(account.get());
        } else {
            return ResponseEntity.status(404).body("Account not found with ID: " + id);
        }
    }

    @GetMapping("/email/{email}")
    public List<Account> getByEmail(@PathVariable String email) {
        return accountRepository.findByEmail(email);
    }

    @GetMapping("/name/{name}")
    public List<Account> getByName(@PathVariable String name) {
        return accountRepository.findByFullName(name);
    }

    @PutMapping("/{id}")
    public Account updateAccount(@PathVariable Long id, @RequestBody Account updatedAccount) {
        return accountRepository.findById(id).map(account -> {
            account.setFullName(updatedAccount.getFullName());
            account.setEmail(updatedAccount.getEmail());
            account.setPhone(updatedAccount.getPhone());
            account.setAddress(updatedAccount.getAddress());
            account.setAccountType(updatedAccount.getAccountType());
            account.setInitialDeposit(updatedAccount.getInitialDeposit());
            return accountRepository.save(account);
        }).orElseThrow(() -> new RuntimeException("Account not found"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAccount(@PathVariable Long id) {
        accountRepository.deleteById(id);
        return ResponseEntity.ok("Account deleted successfully!");
    }
}





